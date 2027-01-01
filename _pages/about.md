---
permalink: /
last_modified_at: "2027-01-02"
redirect_from:
  - /about/
  - /about.html
---

I’m a Senior Researcher in the {{ site.author.bio }} at [ETRI](https://www.etri.re.kr/eng/main/main.etri) and a Ph.D. student at [KAIST](https://www.kaist.ac.kr/en/) [AI](https://gsai.kaist.ac.kr/), where I’m advised by Prof. [Sung Ju Hwang](http://www.sungjuhwang.com/) in the [MLAI Lab](https://www.mlai-kaist.com/).

I build and evaluate **vision-language models and agents**. My research focuses on how they reason about what they see, learn from their own feedback, and act safely and reliably in real-world settings.

<details markdown="1">
<summary>Research Statement <svg class="icon" aria-hidden="true"><use href="#chevron"/></svg></summary>

*Building multimodal foundation models that see, reason, and act reliably in the real world and learn from their own feedback.*

My research spans efficient visual perception, image and video representation learning, and multimodal intelligence. My current research focuses on multimodal safety, spatial reasoning, visual grounding, and reinforcement learning for vision-language models (VLMs) and agents.

I am particularly interested in developing self-improving multimodal models and agents that can learn from their own experiences, evaluate their reasoning, and make safe and reliable decisions in real-world environments.

- **Multimodal safety.** [HoliSafe](https://youngwanlee.github.io/holisafe/) pairs a safety training set with a benchmark for unsafe responses and over-refusal across five image–text scenarios. Its Visual Guard Module (VGM) lets a single vision-language model classify image safety while generating a chat response. [SIA](https://arxiv.org/abs/2507.16856) detects harmful intent in seemingly benign image–text pairs.
- **Spatial reasoning and visual grounding.** [MultihopSpatial](https://youngwanlee.github.io/multihopspatial/) tests whether VLMs can answer multi-step spatial questions and locate the target object. The benchmark and training set are publicly available. GRPO training with separate rewards for correct answers and accurate bounding boxes improved both reasoning and grounding.
- **Self-improving multimodal agents.** [Trinity](https://arxiv.org/abs/2610.04469) improves visual reasoning through unsupervised reinforcement learning (RL) on unlabeled images. A single VLM serves as Questioner, Solver, and Verifier. The Questioner and Solver train jointly with role-specific rewards and feedback from the Verifier.
- **Agent and video evaluation.** [PopupBench](https://huggingface.co/datasets/Chanhur/Popupbench) tests how GUI agents handle popups as tasks change. [MA-EgoQA](https://ma-egoqa.github.io/) evaluates reasoning across viewpoints, and [VideoICL](https://arxiv.org/abs/2412.02186) adapts models to unfamiliar videos.
- **Efficient AI.** Memory-efficient text-to-image diffusion models ([KOALA](https://youngwanlee.github.io/KOALA/), [DiT-Pruner](https://green-fomo.github.io/ECCV2024/static/papers/14.pdf)), model compression ([PC-LoRA](https://arxiv.org/abs/2406.09117)), and efficient attention and long-context serving for Transformers ([STTABT](https://openreview.net/forum?id=VV0hSE8AxCw), [HiP-Attention](https://openreview.net/forum?id=PTcMzQgKmn), [Cascading KV Cache](https://openreview.net/forum?id=dSneEp59yX)).
- **Visual perception and representation.** Efficient backbones ([VoVNet](https://arxiv.org/abs/1904.09730), [VoV3D](https://arxiv.org/abs/2012.00317), [MPViT](https://arxiv.org/abs/2112.11010)), real-time instance segmentation ([CenterMask](https://arxiv.org/abs/1911.06667)), and self-supervised representation learning ([RC-MAE](https://openreview.net/forum?id=7sn6Vxp92xV), [EVEREST](https://arxiv.org/abs/2211.10636)).

</details>
