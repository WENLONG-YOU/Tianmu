const trainingPlan = {
  "noise": [
    {
      "title": "先会运行Python",
      "work": "照“第一天动手”建文件夹和虚拟环境；安装numpy、matplotlib、jupyter；在VS Code或终端运行print(\"Hello, Tianmu\")；新建first.py输出0—10的平方。",
      "deliver": "first.py、环境版本记录、1张程序运行截图。",
      "accept": "每个人能独立运行脚本并找到保存位置。",
      "help": "暂时不用Jupyter；先确保终端python可运行。"
    },
    {
      "title": "学习变量、循环、函数、图",
      "work": "学习Python的for、列表、def；写函数f(g)=g*g；用matplotlib画g从0到2的曲线，保存为PNG。",
      "deliver": "python_basics.py、f_g.png。",
      "accept": "每人能修改g的范围并重新画图。",
      "help": "用导师提供的10行绘图模板，改三次参数。"
    },
    {
      "title": "学习矩阵、复数和量子门",
      "work": "用NumPy输入2×2的X、Z、H矩阵；计算X|0>、H|0>以及X·X，观察H产生两个振幅；解释测量概率为何是振幅模方。",
      "deliver": "single_qubit.py、2页简单手算记录。",
      "accept": "能说明|0>、|1>、|+>和X、H、Z分别做了什么。",
      "help": "暂不要求张量积，只操作2×2矩阵。"
    },
    {
      "title": "第一次量子线路",
      "work": "运行Qiskit最短线路：创建1比特、施加H、测量1024次；再做2比特H+CNOT，画测量计数图。",
      "deliver": "qiskit_first.py、1比特与Bell态计数图。",
      "accept": "两人不依赖其他同学可复现图。",
      "help": "若Qiskit接口更新，导师提供已测试样例。"
    },
    {
      "title": "认识Ising模型与精确对角化",
      "work": "先构造2比特H=-Z⊗Z-g(X⊗I+I⊗X)，用scipy.linalg.eigh求四个本征值；改变g=0、0.5、1、1.5、2画最低本征值；将N推广到4。",
      "deliver": "ising_ed.py、E_gs_vs_g.png。",
      "accept": "g=0、N=2时最低本征值应为-1；N=4时可得到16维矩阵。",
      "help": "若N=4太困难，先把N=2彻底完成。"
    },
    {
      "title": "建立无噪声Ising线路",
      "work": "由导师提供一个N=2的简短参数化线路；计算其期望能量、X、ZZ；与精确对角化对比；扩展到N=4，记录E_gs和E_ideal_circuit不是一回事。",
      "deliver": "ising_clean.py、clean_reference.csv。",
      "accept": "能解释为什么变分线路能量可能高于严格基态能量。",
      "help": "固定线路参数而不做VQE优化，先解决可观测量的计算。"
    },
    {
      "title": "运行Qiskit官方噪声教程",
      "work": "打开Qiskit Aer Building Noise Models，复制Pauli/退极化和ReadoutError示例；先用1比特线路比较无噪声与含噪计数；改变噪声强度。",
      "deliver": "noise_one_qubit.py、readout_compare.png。",
      "accept": "噪声=0时回到理想计数；增加噪声后分布有变化。",
      "help": "只做1种噪声通道即可过关；第二种第8周补。"
    },
    {
      "title": "组合噪声与第二个月考核",
      "work": "把单门误差、双门误差、读出误差加入2比特线路；在1个固定N=4线路上输出含噪期望值；与导师统一共同基准的门类型和噪声插入位置。",
      "deliver": "noise_model.py、noise_effects.png、第2月检查表。",
      "accept": "一键输出同一电路理想/含噪结果，并写出3个参数含义。",
      "help": "先只保留单门噪声+读出噪声两参数。"
    },
    {
      "title": "设计校准线路而不是只算Ising能量",
      "work": "列出至少10种短校准线路：|0>、|1>、|+>制备，各自X/Z基测量，加入H/X/CNOT和不同门重复次数；在导师指导下防止不同参数不可区分。",
      "deliver": "calibration_design.csv（线路编号、门序列、测量基）。",
      "accept": "任何学生能说出哪条线路主要识别读出误差、哪条识别门误差。",
      "help": "老师直接提供10个线路模板供学生改门数。"
    },
    {
      "title": "生成隐藏真值的模拟数据",
      "work": "老师单独设定p_1q、p_2q、p_readout真值，学生的校准程序不读取其数值；模拟10—30条线路，每条先256 shots调试再1024 shots；保存概率频数CSV。",
      "deliver": "generate_calibration.py、calibration_train.csv。",
      "accept": "重复同一随机种子能够重现一组数据。",
      "help": "先做2个未知参数，不强行拟合3个。"
    },
    {
      "title": "先做最笨但可靠的搜索",
      "work": "设置5×5网格搜索两参数，计算不同参数下模型预测与测量频数的均方距离；打印最优参数，画误差热力图；再用随机搜索替代网格。",
      "deliver": "grid_search.py、grid_loss.png、random_search.csv。",
      "accept": "能解释“训练集上最小”不等于“测试集最好”。",
      "help": "在教师给的人工数据上先练网格搜索。"
    },
    {
      "title": "用一个普通数学函数认识贝叶斯优化",
      "work": "先按gp_minimize教程寻找 f(x)=(x-0.37)^2 的最小值；尝试两个变量的玩具函数，观察n_calls=10与30时的搜索结果。",
      "deliver": "bo_toy.py、bo_toy_history.png。",
      "accept": "每位学生能说明优化器每次输入和输出的含义。",
      "help": "若依赖不兼容，以随机搜索完成本周并让导师修复环境。"
    },
    {
      "title": "贝叶斯优化拟合2个噪声参数",
      "work": "把第11周的误差函数封装成objective(theta)，用gp_minimize对两个参数寻优；控制优化评估次数为20—40次；与同样评估次数的随机搜索比较。",
      "deliver": "bo_noise_2p.py、optimizer_compare.csv。",
      "accept": "能运行完整“数据→优化→最佳参数”的程序。",
      "help": "先用无shot波动的模型预测概率拟合已固定的含噪测量数据。"
    },
    {
      "title": "扩展到第三个噪声参数",
      "work": "在导师检查校准线路可辨识性后加入第三参数；若不稳定，保留两参数结果并额外分析为什么三参数难分辨；记录参数估计误差与搜索成本。",
      "deliver": "bo_noise_3p.py或identifiability_note.txt。",
      "accept": "至少完成两参数优化且有独立对照。",
      "help": "三参数识别仅作进阶，不阻碍结题。"
    },
    {
      "title": "真正学习主论文",
      "work": "分工读Ji等论文摘要、图1/研究流程、方法部分；用一页中文说明“已知物理结构+有限数据+贝叶斯优化”；将自己的实验与论文作一张“相同点/简化点”表。",
      "deliver": "paper_summary_ji.txt、10分钟组内讲解。",
      "accept": "没有读懂复杂数学也能准确说出研究目的和比较方式。",
      "help": "只讲论文一张图和一个结论即可。"
    },
    {
      "title": "独立测试和第四个月考核",
      "work": "固定所有已学参数；构造≥15条与训练集不同的测试线路（改变门重复次数、部分外场g、深度）；比较“真实数据、默认参数模型、学习参数模型”。",
      "deliver": "test_predictions.csv、heldout_hellinger.png。",
      "accept": "≥30校准线路、≥15测试线路、每条≥1024 shots；3个随机种子分开保存。",
      "help": "若运行时间不足，先做单种子再补三次，不删除历史记录。"
    },
    {
      "title": "迁移到共同四比特Ising模型",
      "work": "按g=0、0.5、1、1.5、2运行相同的N=4 Ising线路；输出X/ZZ/能量，比较误差；明确这些线路如果在校准时用过，就不能重新称为独立测试。",
      "deliver": "ising_holdout.csv、observable_comparison.png。",
      "accept": "能画出真实含噪数据与学习模型预测随g的变化。",
      "help": "先只做g=1、1.5、2三个点。"
    },
    {
      "title": "改变噪声强度：研究失配",
      "work": "用一套参数训练，在另一套略微偏移的参数上测试；分析预测误差为何增大；可选做“使用5—10条新校准线路重新优化”。",
      "deliver": "drift_experiment.csv、drift_effect.png。",
      "accept": "能正确解释模型失配而不宣称算法必定更好。",
      "help": "只研究读出错误率变化一种漂移。"
    },
    {
      "title": "学习测量预算与统计重复",
      "work": "比较256、1024、4096 shots对参数估计结果的影响；同一条件至少3个随机种子；统计模型校准总shots以及优化调用次数。",
      "deliver": "budget.csv、budget_vs_error.png。",
      "accept": "曲线来自真实运行结果，能解释shot噪声与模型误差的区别。",
      "help": "若计算量大只比较256与1024。"
    },
    {
      "title": "形成论文式四张核心图",
      "work": "筛选图1噪声响应、图2优化收敛、图3测试分布误差、图4Ising观测量对照；给出坐标轴、单位、参数、随机种子。",
      "deliver": "figures/f1-f4.png、captions.txt。",
      "accept": "别人只看图注能够大致重做实验。",
      "help": "导师指定4张最有说服力的图。"
    },
    {
      "title": "统一与第二组的数据接口",
      "work": "把噪声模型做成build_noise_model(theta)函数；统一函数输入、输出；JSON存校准结果，CSV存线路结果；和第二组约定同一组seed、g、N和observable。",
      "deliver": "noise_interface.py、fitted_noise.json、README_interface.txt。",
      "accept": "第二组用提供的接口运行一个4比特线路。",
      "help": "不能做函数接口时至少提供明确参数和CSV。"
    },
    {
      "title": "第一次真正联合实验",
      "work": "第二组发来2—3条固定Ising线路；本组用学习噪声和隐藏真实噪声分别输出数据；协助第二组比较误差缓解对噪声校准失配的反应。",
      "deliver": "joint_test_groupA.csv、组间接口检查记录。",
      "accept": "共同结果可重复、字段含义一致。",
      "help": "只完成一条g=1.0线路对接也算完成基础。"
    },
    {
      "title": "整理正式结题材料",
      "work": "整理文件夹、README安装和运行命令、环境版本、数据来源、论文与教程链接；完成3000字以上中文报告，列出与Ji论文的不同。",
      "deliver": "报告初稿、可运行项目、实验数据、复现说明。",
      "accept": "由另一位组员从空环境按README独立运行。",
      "help": "演示视频/截图作为接口异常的补充，不代替代码。"
    },
    {
      "title": "结题答辩与大创/挑战杯方向形成",
      "work": "每位成员讲3分钟自己负责内容，现场运行最小例子；汇总局限、失败尝试；写出2027年可继续研究的1—2个问题如噪声漂移、参数不可辨识。",
      "deliver": "最终TXT报告、代码、≥4图、10分钟PPT/口头演示、未来方向1页。",
      "accept": "明确区分“已复现的缩小规模方法”与“尚未完成的创新”。",
      "help": "不能跑全套时现场至少能跑2比特无噪+含噪+参数搜索。"
    }
  ],
  "mitigation": [
    {
      "title": "安装环境：第一次Python",
      "work": "创建GroupB文件夹、虚拟环境；安装numpy/matplotlib/jupyter；运行print(\"Hello, Tianmu\")；创建自己的“每周实验记录.txt”。",
      "deliver": "hello.py、环境版本、实验记录模板。",
      "accept": "每个成员能独立运行最简单程序。",
      "help": "先不用装Mitiq；留到第5周导师统一安装。"
    },
    {
      "title": "Python基本语法和画图",
      "work": "练习列表、循环、函数、CSV；用matplotlib画sin(x)与cos(x)；学会保存图片和数据。",
      "deliver": "python_plot.py、plot_week2.png、csv_demo.csv。",
      "accept": "能修改横轴范围和线条标签。",
      "help": "用导师5—10行模板练修改参数。"
    },
    {
      "title": "认识量子门、概率、矩阵",
      "work": "用NumPy操作X、Z、H矩阵；计算H|0>、X|0>；解释0/1测量概率；用简单乘积态进入2比特系统。",
      "deliver": "matrices.py、门作用对照笔记。",
      "accept": "能手算单比特概率并与Python一致。",
      "help": "先只做单比特，不急着学习纠缠。"
    },
    {
      "title": "第一次运行量子线路",
      "work": "使用Cirq或Qiskit运行H门与测量；2比特做H+CNOT得到Bell态；修改shots=128和1024观察波动。",
      "deliver": "first_quantum_circuit.py、counts_compare.png。",
      "accept": "能解释shots与测量概率的差别。",
      "help": "先使用导师给的代码，从改shots开始。"
    },
    {
      "title": "建立共同TFIM目标",
      "work": "用SciPy对2比特H=-Z1Z2-g(X1+X2)精确对角化；扩展至N=4；画E_gs对g曲线；由导师发给无噪声目标线路参数并确认观测量。",
      "deliver": "ising_exact.py、ising_ground_vs_g.png。",
      "accept": "g=0的2比特E_gs为-1；懂得目标线路可能不等于基态。",
      "help": "没有量子线路也可以先只完成精确对角化。"
    },
    {
      "title": "只学ZNE，不学所有方法",
      "work": "打开Mitiq“How do I use ZNE?”官方短例子；原样运行，再修改noise_level或scale_factors；画理想、含噪、ZNE的同一观测量对比。",
      "deliver": "zne_tiny.ipynb、zne_first.png。",
      "accept": "至少能跑通一个ZNE算例，知道外推并非总能改善。",
      "help": "若接口不兼容，保留官方网页代码和报错，导师提供已运行Notebook。"
    },
    {
      "title": "CDR入门，先做短例子",
      "work": "打开Mitiq CDR指南，逐单元执行；学习“近Clifford训练电路”和理想经典模拟；如运行量大，先只执行其2比特部分。",
      "deliver": "cdr_tiny.ipynb、1页ZNE与CDR区别说明。",
      "accept": "能用中文解释CDR用什么数据训练。",
      "help": "本周只要求官方CDR短示例，不强求vnCDR。"
    },
    {
      "title": "完整Ising官方教程的第一次接触",
      "work": "下载Mitiq“1D transverse-longitudinal Ising” Notebook，原样运行小范围；记录原版L=5、h_z=0.9、h_x=0.5、Jdt=0.5、n_dt=6；优先跑Z期望值曲线，时间不够只取前3步。",
      "deliver": "ising_mitiq_original.ipynb、Z_vs_time.png、第2月汇报。",
      "accept": "能解释原版模型含纵场，不要直接称为纯横场模型。",
      "help": "先在导师已测试环境运行Notebook的一半。"
    },
    {
      "title": "完成原版Mitiq方法对照",
      "work": "继续运行原版Notebook，得到无噪声、含噪、ZNE、CDR；有余力加vnCDR；记录哪一行设置噪声、哪一行计算观测量。",
      "deliver": "ising_mitiq_baselines.csv、baseline_plot.png。",
      "accept": "至少四种数据标签齐全，不混淆原版和修改版。",
      "help": "如果计算过慢，缩短Trotter步数并注明与原版差异。"
    },
    {
      "title": "把官方示例改成纯横场Ising",
      "work": "备份原版Notebook；改h_z=0；统一N=4或L=4；检查教程的演化符号约定和门角；新图标为“修改后的TFIM”，不能宣称完全复现原图。",
      "deliver": "tfim_from_mitiq.ipynb、tfim_z_plot.png。",
      "accept": "相同参数重跑得到相同趋势，说明已变更模型。",
      "help": "先只改h_z=0，N保持5也可以。"
    },
    {
      "title": "认识fiducial辅助线路：1比特",
      "work": "阅读DAEM论文Figure 1和fiducial部分；做Rx(phi)与Rx(-phi/2)Rx(phi/2)的矩阵对照；对后者验证无噪声为I、有噪声后不是I。",
      "deliver": "fiducial_1q.py、circuit_identity_check.txt。",
      "accept": "矩阵乘积与I的数值差<1e-10；能解释“门操作和噪声保留相似”只是合理近似。",
      "help": "先不用多比特和神经网络。"
    },
    {
      "title": "构造2比特fiducial并验证理想标签",
      "work": "设置2比特Rx层+CNOT的目标线路；做替换旋转门的fiducial，保留CNOT；对|00>、|01>和|++>计算理想输出，确认fiducial一般不是整体I。",
      "deliver": "fiducial_2q.py、table_fiducial_outputs.csv。",
      "accept": "每条辅助线路理想输出可用无噪声模拟重现。",
      "help": "若2比特太难，先验证一条含CNOT线路。"
    },
    {
      "title": "扩展到固定4比特门骨架",
      "work": "在导师提供的四比特目标线路上复制门序列；将全部可调单比特旋转门成对替换，保留CNOT或CZ骨架；逐条做无噪声验证，输出能运行的fiducial 4比特线路。",
      "deliver": "fiducial_4q.py、fiducial_structure.txt。",
      "accept": "能画出目标电路与fiducial骨架对比，理想输出数值可算。",
      "help": "先固定g=1.0、单个线路参数组。"
    },
    {
      "title": "生成第一个DAEM辅助数据集",
      "work": "从随机单比特乘积态构造至少30个输入（如每比特H、Ry不同角度）；运行fiducial含噪/理想电路，得到X、Z或ZZ期望值；按行保存为CSV。",
      "deliver": "make_fiducial_data.py、fiducial_train_30.csv。",
      "accept": "每行有sample_id、observable、noisy、ideal_label、noise_id、seed。",
      "help": "没有足够时间就先做10个并检查每条标签。"
    },
    {
      "title": "数据规模到100条及独立划分",
      "work": "将辅助输入样本增加到100个；随机种子固定；按照输入态/样本组分成训练60、验证20、独立辅助测试20，避免同一态的多观测量分到不同集合造成泄漏。",
      "deliver": "fiducial_100.csv、data_split.csv。",
      "accept": "测试时不能再用测试集调参；报告三部分数量。",
      "help": "先做70条，但在第17周以前补足100条。"
    },
    {
      "title": "先学Ridge，不急着神经网络",
      "work": "用scikit-learn Ridge学习含噪期望值→fiducial理想标签；从单个观测量开始，再扩展到X/ZZ多观测量；用验证集选超参数，测试集报告MAE。",
      "deliver": "train_ridge.py、ridge_metrics.csv、ridge_scatter.png。",
      "accept": "能解释输入特征、标签和独立测试误差。",
      "help": "只用含噪标量拟合单个观测量先跑通。"
    },
    {
      "title": "学习最小MLP",
      "work": "用MLPRegressor(hidden_layer_sizes=(16,))训练同样数据；设置random_state；对照Ridge，不预设MLP必然更强；尝试可视化训练损失。",
      "deliver": "train_mlp.py、mlp_vs_ridge.png。",
      "accept": "同一测试集比较MAE，并保存模型参数/随机种子。",
      "help": "若MLP很差，接受结果，保留Ridge作为可行基线。"
    },
    {
      "title": "目标线路的第一次误差缓解测试",
      "work": "冻结上周模型；对同一g=1.0的真实“目标Ising线路”计算含噪X/ZZ值；输入修正模型得预测；无噪声目标线路结果仅用于打分；检查是否泛化。",
      "deliver": "evaluate_target.py、target_g1.csv。",
      "accept": "目标理想输出从未进入训练和超参数选择。",
      "help": "先只评估1个可观测量，不要急着算所有量。"
    },
    {
      "title": "多个横场值与能量结果",
      "work": "用同一物理线路结构、不同已准备好的目标参数，测试至少8个g；输出X/ZZ与能量E=-∑<ZZ>-g∑<X>；画含噪/修正/理想的g曲线。",
      "deliver": "tfim_energy_vs_g.png、target_8g.csv。",
      "accept": "对≥8个g输出结果，并区分E_gs与E_ideal_circuit。",
      "help": "若目标线路预备困难，导师固定变分参数，按实际“线路观测量”结题。"
    },
    {
      "title": "与ZNE、CDR及已有作品比较",
      "work": "在同一组Ising线路和噪声设置运行原始含噪、ZNE、CDR和本组DAEM教学版；有余力加vnCDR和S-ZNE；算MAE、RMSE并记录每种方法训练/外推的量子shots。",
      "deliver": "methods_compare.csv、mae_vs_method.png、budget_table.csv。",
      "accept": "至少包含原始含噪、ZNE、DAEM三个对照，并诚实记录方法差别。",
      "help": "如果CDR无法对接4比特，保留单独教程结果，最终只比ZNE与DAEM。"
    },
    {
      "title": "噪声变化与第一组对接准备",
      "work": "用训练噪声θ_A和测试噪声θ_B比较修正效果；第一组发来已校准参数/仿真器，本组先不用重训练，把冻结模型直接预测，再做少量辅助数据更新的可选对照。",
      "deliver": "cross_noise.csv、drift_mae.png、接口说明。",
      "accept": "能正确说明噪声条件变化下性能变化。",
      "help": "最少完成2组不同读出噪声强度。"
    },
    {
      "title": "真正联合实验",
      "work": "使用第一组提供的共用4比特Ising样本和噪声接口，生成一组新测试数据；比较“按原始噪声训练的DAEM”和“使用新校准数据微调/重新训练（可选）”；记录校准+DAEM成本。",
      "deliver": "joint_test_groupB.csv、联合误差图。",
      "accept": "相同N、g、observable、shots与第一组对齐。",
      "help": "如果联合新算法还没做出来，先完成同条件交叉测试。"
    },
    {
      "title": "写报告与做独立复现",
      "work": "整理所有脚本和Notebook、环境依赖；明确“官方Mitiq可直接运行”和“DAEM依论文自行编写”的边界；完成3000字以上中文报告，至少四张研究图。",
      "deliver": "README、report_groupB.txt、完整实验数据和代码。",
      "accept": "其他组员新建环境可运行ZNE短示例与自己的DAEM脚本。",
      "help": "保留录屏用于展示，但不代替可运行源码。"
    },
    {
      "title": "完成结题、提出后续竞赛问题",
      "work": "每位成员独立讲3分钟，展示fiducial为何理想可计算；现场运行一条目标线路并给出修正值；提出下一阶段“能否利用第一组的校准数据更有效选择辅助训练样本”的研究方案。",
      "deliver": "完整TXT报告、代码、≥4图、10分钟汇报及下一阶段计划。",
      "accept": "必须同时写明改善、失败与适用边界，不夸大与原论文的符合程度。",
      "help": "保底只做Mitiq Ising原版对照+简化fiducial+Ridge评估。"
    }
  ]
};
