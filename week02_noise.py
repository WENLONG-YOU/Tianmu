"""Estimate two noise parameters from Z and X measurement counts.

The teaching model applies amplitude damping (gamma) followed by a random
Z gate (phase_flip). X-basis counts already include the basis change.
"""

import argparse
import csv
from math import sqrt
from pathlib import Path


def read_cases(path):
    cases = {}
    with path.open(newline="", encoding="utf-8-sig") as file:
        for row in csv.DictReader(file):
            sample, experiment = row["sample"], row["experiment"]
            n0, n1 = int(row["n0"]), int(row["n1"])
            if min(n0, n1) < 0 or n0 + n1 == 0:
                raise ValueError(f"{sample}: counts must be nonnegative with a positive total")
            case = cases.setdefault(sample, {})
            if experiment not in {"one_z", "plus_x"} or experiment in case:
                raise ValueError(f"{sample}: expected one one_z and one plus_x row")
            case[experiment] = (n0, n1, row["gamma_set"], row["phase_flip_set"])
    if not cases:
        raise ValueError("No samples in input CSV")
    return cases


def estimate(sample, case):
    if set(case) != {"one_z", "plus_x"}:
        raise ValueError(f"{sample}: both one_z and plus_x are required")
    z0, z1, gamma_set, phase_set = case["one_z"]
    x0, x1, gamma_x, phase_x = case["plus_x"]
    if (gamma_set, phase_set) != (gamma_x, phase_x):
        raise ValueError(f"{sample}: both rows must use the same noise settings")

    z_mean = (z0 - z1) / (z0 + z1)
    x_mean = (x0 - x1) / (x0 + x1)
    # Z = 2 gamma - 1  and  X = sqrt(1 - gamma) * (1 - 2 phase_flip).
    gamma = (z_mean + 1) / 2
    phase = (1 - x_mean / sqrt(1 - gamma)) / 2 if gamma < 1 else None
    return {
        "sample": sample,
        "gamma_set": gamma_set,
        "phase_flip_set": phase_set,
        "shots_z": z0 + z1,
        "shots_x": x0 + x1,
        "z_mean": z_mean,
        "x_mean": x_mean,
        "gamma_est": gamma,
        "phase_flip_est": phase,
    }


def save_plot(results):
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
    except ImportError:
        raise SystemExit("CSV saved. To draw the PNG, install matplotlib and rerun with --plot.")

    sweep = sorted(
        (row for row in results if row["gamma_set"] != ""),
        key=lambda row: float(row["gamma_set"]),
    )
    if not sweep:
        raise SystemExit("CSV saved. Plotting requires rows with known gamma_set.")
    gamma_values = [float(row["gamma_set"]) for row in sweep]
    fig, ax = plt.subplots(figsize=(6.5, 4), layout="constrained")
    ax.plot(gamma_values, [row["z_mean"] for row in sweep], "o-", label="|1>, Z basis")
    ax.plot(gamma_values, [row["x_mean"] for row in sweep], "s-", label="|+>, X basis")
    ax.set(xlabel="Amplitude damping gamma", ylabel="Measured expectation", ylim=(-1.05, 1.05))
    ax.legend()
    fig.savefig("week02_noise.png", dpi=160)
    plt.close(fig)
    print("Saved week02_noise.png")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, nargs="?", default=Path(__file__).with_suffix(".csv"))
    parser.add_argument("--plot", action="store_true", help="save a PNG with matplotlib")
    args = parser.parse_args()
    try:
        results = [estimate(sample, case) for sample, case in read_cases(args.input).items()]
    except (OSError, KeyError, ValueError) as error:
        parser.error(str(error))

    for row in results:
        phase = row["phase_flip_est"]
        phase_text = f"{phase:.4f}" if phase is not None else "unidentifiable"
        note = " (outside [0, 1]; check counts and model)" if phase is not None and not 0 <= phase <= 1 else ""
        print(f"{row['sample']}: Z={row['z_mean']:.4f}  X={row['x_mean']:.4f}  "
              f"gamma={row['gamma_est']:.4f}  phase_flip={phase_text}{note}")

    with Path("week02_noise_result.csv").open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=results[0].keys())
        writer.writeheader()
        writer.writerows(results)
    print("Saved week02_noise_result.csv")
    if args.plot:
        save_plot(results)


if __name__ == "__main__":
    main()
