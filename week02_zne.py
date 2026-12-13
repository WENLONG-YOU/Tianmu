"""Fit linear zero-noise extrapolation to two-qubit Ising X1 counts.

The included CSV has synthetic binomial counts. Its ideal reference is
cos(2*t) for one Trotter step from |++> with J=1: a ZZ coupling followed
by transverse X rotations. In this teaching model the noisy expectation
is ideal_x1 * 0.94**scale. It models attenuation at three noise scales.
"""

import argparse
import csv
from math import isfinite
from pathlib import Path
from statistics import mean


SCALES = (1, 3, 5)


def read_circuits(path):
    circuits = {}
    with path.open(newline="", encoding="utf-8-sig") as file:
        for row in csv.DictReader(file):
            circuit = row["circuit"]
            scale = int(row["scale"])
            t, ideal = float(row["t"]), float(row["ideal_x1"])
            n0, n1 = int(row["n0"]), int(row["n1"])
            if not isfinite(t) or not -1 <= ideal <= 1:
                raise ValueError(f"{circuit}: t must be finite and ideal_x1 must be in [-1, 1]")
            if min(n0, n1) < 0 or n0 + n1 == 0:
                raise ValueError(f"{circuit}: counts must be nonnegative with a positive total")
            metadata, measurements = circuits.setdefault(circuit, ((t, ideal), {}))
            if metadata != (t, ideal) or scale not in SCALES or scale in measurements:
                raise ValueError(f"{circuit}: use one row per scale and a consistent t and ideal_x1")
            measurements[scale] = ((n0 - n1) / (n0 + n1), n0 + n1)
    if not circuits:
        raise ValueError("No circuit data in input CSV")
    return circuits


def analyze(circuit, metadata, measurements):
    if set(measurements) != set(SCALES):
        raise ValueError(f"{circuit}: scales 1, 3 and 5 are required")
    t, ideal = metadata
    values = [measurements[scale][0] for scale in SCALES]
    x_mean, y_mean = mean(SCALES), mean(values)
    slope = sum((x - x_mean) * (y - y_mean) for x, y in zip(SCALES, values))
    slope /= sum((x - x_mean) ** 2 for x in SCALES)
    intercept = y_mean - slope * x_mean
    before, after = abs(values[0] - ideal), abs(intercept - ideal)
    return {
        "circuit": circuit,
        "t": t,
        "ideal_x1": ideal,
        **{f"x1_scale{scale}": value for scale, value in zip(SCALES, values)},
        "slope": slope,
        "zne_x1": intercept,
        "absolute_error_before": before,
        "absolute_error_after": after,
        "total_shots": sum(measurements[scale][1] for scale in SCALES),
        "improved": after < before,
    }


def save_plot(results):
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
    except ImportError:
        raise SystemExit("CSV saved. To draw the PNG, install matplotlib and rerun with --plot.")

    result = results[0]
    fig, ax = plt.subplots(figsize=(6.5, 4), layout="constrained")
    ax.scatter(SCALES, [result[f"x1_scale{s}"] for s in SCALES], label="Measured")
    intercept = result["zne_x1"]
    ax.plot([0, 5], [intercept, intercept + 5 * result["slope"]], "--", label="Linear fit")
    ax.scatter([0], [intercept], marker="D", label="Extrapolated")
    ax.axhline(result["ideal_x1"], color="0.4", linestyle=":", label="Ideal reference")
    ax.set(title=result["circuit"], xlabel="Noise scale", ylabel="<X1>", xticks=(0, *SCALES))
    ax.legend()
    fig.savefig("week02_zne.png", dpi=160)
    plt.close(fig)
    print("Saved week02_zne.png (first circuit)")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, nargs="?", default=Path(__file__).with_suffix(".csv"))
    parser.add_argument("--plot", action="store_true", help="save a PNG for the first circuit")
    args = parser.parse_args()
    try:
        results = [analyze(name, *data) for name, data in read_circuits(args.input).items()]
    except (OSError, KeyError, ValueError) as error:
        parser.error(str(error))

    for row in results:
        print(f"{row['circuit']}: ideal={row['ideal_x1']:.4f}  ZNE={row['zne_x1']:.4f}  "
              f"error {row['absolute_error_before']:.4f} -> {row['absolute_error_after']:.4f}  "
              f"shots={row['total_shots']}")
    with Path("week02_zne_result.csv").open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=results[0].keys())
        writer.writeheader()
        writer.writerows(results)
    print("Saved week02_zne_result.csv")
    if args.plot:
        save_plot(results)


if __name__ == "__main__":
    main()
