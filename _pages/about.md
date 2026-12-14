---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<style>
.co {
  color: #888888;
}
</style>

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

I'm **Youngwan**, a _senior researcher_ at [ETRI](https://www.etri.re.kr/eng/main/main.etri) and _Ph.D student_ in Graduate school of [AI](https://gsai.kaist.ac.kr/) at [KAIST](https://www.kaist.ac.kr/en/), where I'm advised by Prof. [Sung Ju Hwang](http://www.sungjuhwang.com/) in the [Machine Learning and Artificial Intelligence (MLAI)](https://www.mlai-kaist.com/) lab. I received my B.S and M.S. degrees at Inha University in 2015 and 2017, respectively, advised by [Hakil Kim](https://vision.inha.ac.kr/).

**Research Statement.** *I build multimodal foundation models that see, reason, and act reliably in the real world — and learn to improve themselves.* Building on my earlier work in efficient visual perception, I now focus on vision-language models and agents: making them safe and reliable, measuring where they fail, and training them to improve from their own feedback.

- 🔁 **Self-improving multimodal models**: label-free reinforcement learning in which a vision-language model generates, solves, and verifies its own problems ([Trinity](https://arxiv.org/abs/2610.04469)).
- 🛡️ **Safe and reliable multimodal agents**: holistic safety benchmarking and modeling for VLMs ([HoliSafe](https://youngwanlee.github.io/holisafe/)), robustness of GUI agents to on-screen popup dialogs ([PopupBench](https://openreview.net/forum?id=JxdrzkZn7V)), compositional spatial reasoning ([MultihopSpatial](https://youngwanlee.github.io/multihopspatial/)), and out-of-distribution video understanding ([VideoICL](https://arxiv.org/abs/2412.02186)).
- 📊 **Data and evaluation**: benchmarks and training data that expose where multimodal models and agents fail ([HoliSafe](https://huggingface.co/datasets/etri-vilab/holisafe-bench), [MultihopSpatial](https://huggingface.co/datasets/etri-vilab/MultihopSpatial), [PopupBench](https://openreview.net/forum?id=JxdrzkZn7V), [MA-EgoQA](https://ma-egoqa.github.io/)).
- ⚡ **Efficient AI**: memory-efficient text-to-image diffusion models ([KOALA](https://youngwanlee.github.io/KOALA/), [DiT-Pruner](https://green-fomo.github.io/ECCV2024/static/papers/14.pdf)), model compression ([PC-LoRA](https://arxiv.org/abs/2406.09117)), and efficient attention and long-context serving for Transformers ([STTABT](https://openreview.net/forum?id=VV0hSE8AxCw), [HiP-Attention](https://openreview.net/forum?id=PTcMzQgKmn), [Cascading KV Cache](https://openreview.net/forum?id=dSneEp59yX)).
- 👁️ **Visual perception**: efficient backbones ([VoVNet](https://arxiv.org/abs/1904.09730), [VoV3D](https://arxiv.org/abs/2012.00317), [MPViT](https://arxiv.org/abs/2112.11010)), real-time instance segmentation ([CenterMask](https://arxiv.org/abs/1911.06667)), and self-supervised representation learning ([RC-MAE](https://openreview.net/forum?id=7sn6Vxp92xV), [EVEREST](https://arxiv.org/abs/2211.10636)).

I aspire to practice [Slow Science](http://slow-science.org/).



# 🎉 News
- *2026.06*: &nbsp;🎉🎉 MultihopSpatial has been accepted at ECCV 2026. 
- *2026.02*: &nbsp;🎉🎉 Holisafe has been accepted at CVPR Findings 2026. 
- *2025.02*: &nbsp;🎉🎉 VideoICL has been accepted at CVPR 2025. 
- *2025.01*: &nbsp;🎉🎉 Two papers have been accepted at ICLR 2025. 
- *2024.09*: &nbsp;🎉🎉 KOALA has been accepted at NeurIPS 2024. 
- *2024.08*: &nbsp;🎉🎉 DiT-Pruner has been accepted at ECCVW 2024. 
- *2024.05*: &nbsp;🎉🎉 EVEREST has been accepted at ICML 2024. 
- *2023.12*: &nbsp;🎉🎉 KOALA, a fast Text-to-Image sythesis model, has been released. 
- *2023.02*: &nbsp;🎉🎉 Two papers have been accepted at ICLR 2023. 
- *2022.02*: &nbsp;🎉🎉 One paper has been accepted at CVPR 2022. 

# 📚 Publications 
[Google Scholar full list](https://scholar.google.com/citations?user=EqemKYsAAAAJ&hl)

* ## PopupBench: Diagnosing Popup Blindness in Vision–Language GUI Agents <br>
    <span class="co">Chan Hur\*, Youngjae Lee\*, Hyeyoung Park, Hyung Wook Noh,</span> **Youngwan Lee**<sup>†</sup> <br>
    *:equal contribtion, †:corresponding author <br>
    Conference on Neural Information Processing Systems (<span style="color:darkred">**NeurIPS**</span>) 2026 Workshop on Interpreting Agent Behavior (IAB) <br>
   [[paper]](https://openreview.net/forum?id=JxdrzkZn7V)

* ## Trinity: Self-Evolving Vision-Language Models with a Self-Verifier <br>
    **Youngwan Lee**, <span class="co">Yong-Ju Lee, Sung Ju Hwang</span> <br>
    Conference on Neural Information Processing Systems (<span style="color:darkred">**NeurIPS**</span>) 2026 Workshop on Agentic AI for Biological Discovery (AgenticLS) <br>
   [[paper]](https://arxiv.org/abs/2610.04469) / [[OpenReview]](https://openreview.net/forum?id=bYAf281dZF) / [[Model]](https://huggingface.co/etri-vilab/Trinity-Qwen3-VL-8B-OmniScience)

* ## MultihopSpatial: Multi-hop Compositional Spatial Reasoning Benchmark for Vision-Language Model <br>
    **Youngwan Lee\***, <span class="co"> Sujin Jang\*, Yoorhim Cho, Seunghwan Lee, Yong-Ju Lee, Sung Ju Hwang</span> <br>
    *:equal contribtion <br>
    European Conference on Computer Vision (<span style="color:darkred">**ECCV**</span>) 2026 <br>
   [[Project page]](https://youngwanlee.github.io/multihopspatial/) / [[paper]](https://arxiv.org/abs/2603.18892) / [[Dataset]](https://huggingface.co/datasets/etri-vilab/MultihopSpatial) / [[Model]](https://huggingface.co/etri-vilab/MultiHopSpatial-Qwen3-VL-4B-Instruct) / [[code]](https://github.com/youngwanLEE/multihopspatial)

* ## MA-EgoQA: Question Answering over Egocentric Videos from Multiple Embodied Agents<br>
   <span class="co">Kangsan Kim, Yanlai Yang, Suji Kim, Woongyeong Yeo,</span> **Youngwan Lee**, <span class="co">Mengye Ren, Sung Ju Hwang</span> <br>
   <span style="color:darkred">**Arxiv**</span> 2026 <br>
   [[project page]](https://ma-egoqa.github.io/) / [[paper]](https://arxiv.org/abs/2603.09827) / [[Dataset]](https://huggingface.co/datasets/KangsanKim71/MA-EgoQA) / [[code]](https://github.com/KangsanKim07/MA-EgoQA) <br>


* ## HoliSafe: Holistic Safety Benchmarking and Modeling for Vision-Language Model <br>
    **Youngwan Lee**, <span class="co">Kangsan Kim, Kwanyong Park, Ilchae Jung, Sujin Jang, Seanie Lee, Yong-Ju Lee, Sung Ju Hwang</span> <br>
    Computer Vision and Pattern Recognition (<span style="color:darkred">**CVPR**</span>) Findings 2026 <br>
   [[Project page]](https://youngwanlee.github.io/holisafe/) / [[paper]](https://www.arxiv.org/pdf/2506.04704) / [[Dataset]](https://huggingface.co/datasets/etri-vilab/holisafe-bench) / [[Model]](https://huggingface.co/collections/etri-vilab/safe-vlms) / [[code]](https://github.com/youngwanLEE/holisafe)


 * ## VideoICL: Confidence-based Iterative In-context Learning for Out-of-Distribution Video Understanding <br>
    <span class="co">Kangsan Kim, Geon Park,</span> **Youngwan Lee**, <span class="co">Woongyeong Yeo, Sung Ju Hwang</span> <br>
    Computer Vision and Pattern Recognition (<span style="color:darkred">**CVPR**</span>) 2025  <br>
    [[paper]](https://arxiv.org/abs/2412.02186) / [[poster]](https://www.dropbox.com/scl/fi/y8k2ibj7gptq1cnrmyc67/videoicl_cvpr25_poster.pdf?rlkey=gh8h20f9xgjhh24wqqijiwc8l&st=2eajus6r&dl=0) / [[code]](https://github.com/KangsanKim07/VideoICL) <br>

* ## A Training-Free Sub-quadratic Cost Transformer Model Serving Framework with Hierarchically Pruned Attention <br>
    <span class="co">Heejun Lee\*, Geon Park\*,</span> **Youngwan Lee**\*, <span class="co">Jaduk Suh\*, Jina Kim, Wonyong Jeong, Bumsik Kim, Hyemin Lee, Myeongjae Jeon, Sung Ju Hwang</span> <br>
    *:equal contribtion <br>
    Internation Conference on Learning Representation (<span style="color:darkred">**ICLR**</span>) 2025  <br>
    [[paper]](https://openreview.net/forum?id=PTcMzQgKmn) / [[code]](https://github.com/DeepAuto-AI/hip-attention)

* ## Training Free Exponential Context Extension via Cascading KV Cache <br>
    <span class="co">Jeffrey Willette, Heejun Lee,</span> **Youngwan Lee**, <span class="co">Myeongjae Jeon, Sung Ju Hwang</span> <br>
    Internation Conference on Learning Representation (<span style="color:darkred">**ICLR**</span>) 2025  <br>
    [[paper]](https://openreview.net/forum?id=dSneEp59yX&noteId=cXYZDTrz2p) / [[code]](https://github.com/jeffwillette/cascading_kv_cache)

* ## KOALA: Empirical Lessons Toward Memory-Efficient and Fast Diffusion Models for Text-to-Image Synthesis <br>
    **Youngwan Lee**, <span class="co">Kwanyong Park, Yoorhim Cho, Yong-Ju Lee, Sung Ju Hwang</span> <br>
   Advances in Neural Information Processing Systems (<span style="color:darkred">**NeurIPS**</span>) 2024 <br>
   CVPR 2024  Workshop on [Generative Models for Computer Vision](https://generative-vision.github.io/workshop-CVPR-24/) <br>
    [[Project page]](https://youngwanlee.github.io/KOALA/) / [[paper]](https://arxiv.org/abs/2312.04005) / [[OpenReview]](https://openreview.net/forum?id=KNDUBpWV9b&referrer=%5Bthe%20profile%20of%20Youngwan%20Lee%5D(%2Fprofile%3Fid%3D~Youngwan_Lee1)) / [[poster]](https://www.dropbox.com/scl/fi/pg5364swonj14h3yzdlce/poster_koala_final_2.pdf?rlkey=q15vao7myr1l8sgv2292ip5m2&st=hcqwggpb&dl=0) / [[code]](https://github.com/youngwanLEE/sdxl-koala) <br>

* ## DiT-Pruner: Pruning Diffusion Transformer Models for Text-to-Image Synthesis Using Human Preference Scores <br>
    **Youngwan Lee**, <span class="co">Yong-Ju Lee, Sung Ju Hwang</span> <br>
    European Conference on Computer Vision (<span style="color:darkred">**ECCV**</span>) 2024  Workshop on [Green Foundation Models](https://green-fomo.github.io/ECCV2024/)   <br>
    [[paper]](https://green-fomo.github.io/ECCV2024/static/papers/14.pdf)<br>

* ## PC-LoRA: Low-Rank Adaptation for Progressive Model Compression with Knowledge Distillation <br>
    <span class="co">Injoon Hwang\*, Haewon Park\*,</span> **Youngwan Lee\***, <span class="co">Jooyoung Yang, SunJae Maeng</span> <br>
   *:equal contribtion <br>
   Computer Vision and Pattern Recognition (<span style="color:darkred">**CVPR**</span>) 2024  Workshop on [Transformers for Vision (T4V)](https://sites.google.com/view/t4v-cvpr24), <span style="color:purple">**Spotlight**</span> <br>
    [[paper]](https://arxiv.org/abs/2406.09117)<br>

* ## EVEREST: Efficient Masked Video Autoencoder by Removing Redundant Spatiotemporal Tokens <br>
    <span class="co">Sunil Hwang\*, Jaehong Yoon\*</span> **Youngwan Lee\***, <span class="co">Sung Ju Hwang</span> <br>
    *:equal contribtion <br>
   Internation Conference on Machine Learning (<span style="color:darkred">**ICML**</span>) 2024 <br>
   CVPR 2024  Workshop on [Transformers for Vision (T4V)](https://sites.google.com/view/t4v-cvpr24), <span style="color:purple">**Spotlight**</span> <br>
   [[paper]](https://arxiv.org/abs/2211.10636)

* ## Dynamic and Super-Personalized Media Ecosystem Driven by Generative AI: Unpredictable Plays Never Repeating the Same <br>
    <span class="co">Sungjun Ahn, Hyun-Jeong Yim,</span> **Youngwan Lee**, <span class="co">Sung-Ik Park</span> <br>
   IEEE Transactions on Broadcasting 2024 <br>
   [[paper]](https://ieeexplore.ieee.org/abstract/document/10506327)


* ## Visualizing the loss landscape of Self-supervised Vision Transformer  <br>
    **Youngwan Lee**, <span class="co">Jeffrey Ryan Willette, Jonghee Kim, Sung Ju Hwang</span> <br>
   Conference on Neural Information Processing Systems (<span style="color:darkred">**NeurIPS**</span>) 2023  Workshop on [Self-Supervised Learning - Theory and Practice](https://sslneurips23.github.io/index.html)   <br>
    [[paper]](https://arxiv.org/abs/2405.18042)<br>

* ## Exploring the Role of Mean Teachers in Self-supervised Masked Auto-Encoders <br>
    **Youngwan Lee**\*, <span class="co">Jeffrey Ryan Willette\*, Jonghee Kim, Juho Lee, Sung Ju Hwang</span> <br>
    *:equal contribtion <br>
    Internation Conference on Learning Representation (<span style="color:darkred">**ICLR**</span>) 2023  <br>
    [[paper]](https://openreview.net/forum?id=7sn6Vxp92xV) / [[poster]](https://www.dropbox.com/s/mqwdgckil89qh8e/rcmae_poster_final.pdf) / [[slide]](https://docs.google.com/presentation/d/1OoN67hRpyQybe2QcwBX0h1Urq4g40zVrD9lX3AlQgPs/edit?usp=sharing) / [![](https://img.shields.io/github/stars/youngwanLEE/rc-mae?style=social&label=Code+Stars)](https://github.com/youngwanLEE/rc-mae) <br>

 * ## Sparse Token Transformer with Attention Back Tracking <br>
    <span class="co">Heejun Lee, Minki Kang,</span> **Youngwan Lee**, <span class="co">Sung Ju Hwang</span> <br>
    Internation Conference on Learning Representation (<span style="color:darkred">**ICLR**</span>) 2023  <br>
    [[paper]](https://openreview.net/forum?id=VV0hSE8AxCw&referrer=%5BAuthor%20Console%5D(%2Fgroup%3Fid%3DICLR.cc%2F2023%2FConference%2FAuthors%23your-submissions)) / [[poster]](https://www.dropbox.com/s/v15asq628iyt0x9/sparse_token_poster.pdf) / [[slide]](https://docs.google.com/presentation/d/1BPplZugqLyhp2Posig0K62CeTn6DaiALx4D2g0PIt8U/edit#slide=id.p) <br>
 
 
 * ## MPViT: Multi-Path Vision Transformer for Dense Prediction <br>
    **Youngwan Lee**, <span class="co">Jonghee Kim, Jeffrey Ryan Willette, Sung Ju Hwang</span> <br>
    Computer Vision and Pattern Recognition (<span style="color:darkred">**CVPR**</span>) 2022  <br>
    [[paper]](https://arxiv.org/abs/2112.11010) / [[poster]](https://www.dropbox.com/s/56tdh4fmxkm04u9/%5Bfinal%5D%5Bmpvit_poster%5D.pdf) / [[slide]](https://www.dropbox.com/s/1jclnrdlex07yn6/mpvit_presentation.pdf) / [![](https://img.shields.io/github/stars/youngwanLEE/MPViT?style=social&label=Code+Stars)](https://github.com/youngwanLEE/MPViT) <br>

 * ## Localization Uncertainty Estimation for Anchor-Free Object Detection <br>
    **Youngwan Lee**, <span class="co">Joong-Won Hwang, Hyung-Il Kim, Kimin Yun, YongJin Kwon, Yuseok Bae, Sung Ju Hwang</span> <br>
    European Conference on Computer Vision Workshop on [Uncertainty Quantification for Computer Vision](https://uncv2022.github.io/) (<span style="color:darkred">**ECCVW**</span>) 2022  <br>
    [[paper]](https://arxiv.org/abs/2006.15607) / [[poster]](https://www.dropbox.com/s/rxwgveiy7l0isnh/poster.pdf) / [[slide]](https://www.dropbox.com/s/ijp3nofi57jbhbr/uad_presentation.pdf) / [![](https://img.shields.io/github/stars/youngwanLEE/UAD?style=social&label=Code+Stars)](https://github.com/youngwanLEE/UAD) <br>
    
 * ## Diverse Temporal Aggregation and Depthwise Spatiotemporal Factorization for Efficient Video Classification <br>
    **Youngwan Lee**, <span class="co">Hyung-Il Kim, Kimin Yun, Jinyoung Moon</span> <br>
    IEEE Access 2021  <br>
    [[paper]](https://arxiv.org/abs/2012.00317) / [![](https://img.shields.io/github/stars/youngwanLEE/VoV3D?style=social&label=Code+Stars)](https://github.com/youngwanLEE/VoV3D) <br>

 * ## Adversarial training with stochastic weight average <br>
    <span class="co">Joong-Won Hwang,</span> **Youngwan Lee**, <span class="co">Seongchan Oh, Yuseok Bae</span><br>
    International Conference on Image Processing (<span style="color:darkred">**ICIP**</span>) 2021<br>
    [[paper]](https://ieeexplore.ieee.org/abstract/document/9506548) <br>

 * ## Anti-Litter Surveillance based on Person Understanding via Multi-Task Learning <br>
    <span class="co">Kangmin Bae, Kimin Yun, Hyung-Il Kim,</span> **Youngwan Lee**, <span class="co">Jongyoul Park</span> <br>
    The British Machine Vision Conference (<span style="color:darkred">**BMVC**</span>) 2020<br>
    [[paper]](https://www.bmvc2020-conference.com/assets/papers/0279.pdf) <br>

 * ## CenterMask: Real-Time Anchor-Free Instance Segmentation <br>
    **Youngwan Lee**, <span class="co">Jongyoul Park</span> <br>
    Computer Vision and Pattern Recognition (<span style="color:darkred">**CVPR**</span>) 2020 <br>
    [[paper]](https://arxiv.org/abs/1911.06667) / [![](https://img.shields.io/github/stars/youngwanLEE/CenterMask?style=social&label=Code1+Stars)](https://github.com/youngwanLEE/CenterMask)[![](https://img.shields.io/github/stars/youngwanLEE/centermask2?style=social&label=detectron2+Stars)](https://github.com/youngwanLEE/centermask2) <br>

 * ## An Energy and GPU-Computation Efficient Backbone Network for Real-Time Object Detection <br>
    **Youngwan Lee**\*, <span class="co">Joong-Won Hwang\*, Sangrok Lee, Yuseok Bae, Jongyoul Park</span> <br>
    *:equal contribtion <br>
    Computer Vision and Pattern Recognition Workshop on Compact and Efficient Feature Representation and Learning in Computer Vision (<span style="color:darkred">**CVPRW**</span>) 2019  <br>
    [[paper]](https://arxiv.org/abs/1904.09730) / [[timm]](https://huggingface.co/docs/timm/models/ese-vovnet) / [![](https://img.shields.io/github/stars/youngwanLEE/vovnet-detectron2?style=social&label=Code+Stars)](https://github.com/youngwanLEE/vovnet-detectron2) <br>


# 🎖 Honors and Awards
- *2025.04.* Distinguished Researcher Award, ETRI
- *2025.04.* Distinguished Lecturer Award, ETRI
- *2024.04.* Best Paper Award, ETRI 
<!-- - *2022.12* Ministerial Citation (장관표창)<sub>[[certificate](https://www.dropbox.com/scl/fi/2xtwnb1d3x4xz9arbak0p/_.png?rlkey=xlhcjsqsbnl06r7mtj0b19r36&dl=0)]</sub>, Minister of Science and ICT, South Korea -->
- *2022.12.* Ministerial Citation ([장관표창](https://www.dropbox.com/scl/fi/2xtwnb1d3x4xz9arbak0p/_.png?rlkey=xlhcjsqsbnl06r7mtj0b19r36&dl=0)), Minister of Science and ICT, South Korea
- *2022.04.* Distinguished Lecturer Award, ETRI 
- *2022.04.* Best Paper Award, ETRI 
- *2017.06.* **_2nd_ place** in ImageNet Challenge (Detection task, Team [DeepView](https://image-net.org/challenges/LSVRC/2017/results)) 

<!-- # 📖 Educations
- *2019.06 - 2022.04 (now)*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2015.09 - 2019.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  -->

<!-- # 💬 Invited Talks
- *2021.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2021.03*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  \| [\[video\]](https://github.com/) -->

# 💻 Academic Services
- Lecturer
   - 2020-present, AI Academy at ETRI
   - 2022-2023, Hallym University Medical Center
   - 2022, Korea Atomic Energy Research Institute

- Reviewer
   - Journal
      - IEEE Transactions on Pattern Analysis and Machine Intelligence (T-PAMI)
      - IEEE Transactions on Image Processing (T-IP)
      - IEEE Transactions on Intelligent Transportation Systems (T-ITS)
      - IEEE Transactions on Vehicular Technology (T-VT)
      - IEEE Transactions on Circuits and Systems for Video Technology (T-CSVT)
      - International Journal on Computer Vision (IJCV)

   - Conference
      - IEEE/CVF Computer Vision and Pattern Recognition Conference (CVPR) 
      - Neural Information Processing Systems (NeurIPS)
      - International Conference on Learning Representations (ICLR) 
      - International Conference on Machine Learning (ICML) 
      - International Conference on Computer Vision (ICCV) 
      - European Conference on Computer Vision (ECCV) 
      - Association for the Advancement of Artificial Intelligence (AAAI)
      <!-- - ICIP 2023 -->
      <!-- - WACV 2021 2024 -->
