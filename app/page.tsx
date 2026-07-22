"use client";

import { useEffect, useState, type MouseEvent } from "react";

const skills = [
  ["01", "AI 协同编程", "熟悉 ChatGPT、Claude Code 与 AI Agent，能将需求拆解、代码生成和调试串成高效工作流。"],
  ["02", "工程化开发", "以 Java、Python 为核心，掌握 Spring Boot、Docker 与 Linux 基础运维，注重可靠交付。"],
  ["03", "数据洞察", "熟悉 SQL、MySQL、Redis 与 Excel 数据处理，能够完成清洗、统计、查询优化和结果表达。"],
  ["04", "AIGC 实践", "具备 ComfyUI 工作流搭建经验，了解模型配置、提示词优化与批量生成的基础方法。"],
];

const projects = [
  { number: "01", title: "AIGC Workflow", tag: "COMFYUI / PROMPT", className: "work-one", description: "搭建图像生成与提示词优化的基础工作流。" },
  { number: "02", title: "Hospital Data Ops", tag: "EXCEL / SYSTEM", className: "work-two", description: "系统数据整理、权限维护与问题反馈闭环。" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const spotlight = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - box.top}px`);
  };

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.14 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section className="hero" id="home">
        <video className="hero-video" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85">
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="blur-river" />

        <nav className="nav shell">
          <button className="brand" onClick={() => scrollTo("home")} aria-label="回到首页">TJS<span>.</span></button>
          <div className="nav-links">
            <button onClick={() => scrollTo("about")}>关于我</button>
            <button onClick={() => scrollTo("works")}>实践作品</button>
            <button onClick={() => scrollTo("ai-workflow")}>AI 流程</button>
            <button onClick={() => scrollTo("strengths")}>核心优势</button>
          </div>
          <div className="nav-actions">
            <button className="text-button" onClick={() => scrollTo("contact")}>联系我 <span>↗</span></button>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="打开导航菜单">{menuOpen ? "×" : "☰"}</button>
          </div>
        </nav>

        <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
          {[['关于我', 'about'], ['实践作品', 'works'], ['AI 流程', 'ai-workflow'], ['核心优势', 'strengths'], ['联系我', 'contact']].map(([label, id]) => (
            <button key={id} onClick={() => { scrollTo(id); setMenuOpen(false); }}>{label}</button>
          ))}
        </div>

        <div className="hero-content shell">
          <p className="eyebrow animate delay-1">PERSONAL PORTFOLIO · 2026</p>
          <h1 className="animate delay-2">WRITE THE<br /><i>FUTURE.</i></h1>
          <div className="hero-bottom animate delay-3">
            <p>唐嘉硕 / AI 编程工程师<br />把技术、数据与 AI 能力，转化为真正可用的数字体验。</p>
            <button className="round-link" onClick={() => scrollTo("about")} aria-label="向下浏览">↓</button>
          </div>
        </div>
        <p className="side-caption">SCROLL TO DISCOVER <span>↓</span></p>
      </section>

      <section className="about-section shell section reveal" data-reveal id="about">
        <div className="section-label"><span>01</span> PROFILE</div>
        <div className="about-grid">
          <div className="portrait-card interactive-card" onMouseMove={spotlight}>
            <div className="portrait-noise" />
            <div className="portrait-initials">T<br />J<br />S</div>
            <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
            <p>HANGZHOU · CHINA</p>
          </div>
          <div className="about-copy">
            <p className="large-intro">曾就读于浙江万里学院软件工程专业，专注于 <em>AI 协同开发</em>、数据处理与技术支持。在复杂信息中寻找清晰路径，并把想法做成可交付的成果。</p>
            <div className="numbers">
              <div><b>06</b><span>英语等级 CET</span></div>
              <div><b>2026</b><span>毕业年份</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="timeline-section section shell reveal" data-reveal id="experience">
        <div className="timeline-heading">
          <div className="section-label"><span>02</span> EXPERIENCE</div>
          <h2>经历让技术<br />真正落地。</h2>
        </div>
        <div className="timeline-list">
          <article className="timeline-item"><div className="timeline-date">2022.09 — 2026.06</div><div><p className="timeline-kicker">EDUCATION</p><h3>浙江万里学院 <span>· 软件工程 / 本科</span></h3><p>系统学习软件开发全流程，核心课程包括数据结构与算法、操作系统原理、数据库系统、软件测试与质量保证、计算机网络、Java 程序设计。</p></div></article>
          <article className="timeline-item"><div className="timeline-date">2025.09 — 2025.12</div><div><p className="timeline-kicker">INTERNSHIP</p><h3>郑州仁康医院有限责任公司 <span>· 实习生</span></h3><p>协助整理医院系统运行数据与问题反馈记录；使用 Excel 进行数据统计与问题跟踪；参与系统数据备份、权限管理及基础信息维护。</p></div></article>
          <article className="timeline-item"><div className="timeline-date">2023.09 — 2025.06</div><div><p className="timeline-kicker">CAMPUS EXPERIENCE</p><h3>校园计算机技术服务小组 <span>· 技术干事</span></h3><p>整理实验数据、搭建编程测试环境，参与校园管理小程序开发；运用 Java、MySQL 编写基础功能模块，并组织计算机基础知识分享会。</p></div></article>
        </div>
      </section>

      <section className="works-section section reveal" data-reveal id="works">
        <div className="shell works-heading">
          <div className="section-label"><span>03</span> SELECTED WORK</div>
          <h2>不是堆叠技能，<br />而是解决问题。</h2>
        </div>
        <div className="work-strip shell">
          {projects.map((project) => <article className={`work-card interactive-card ${project.className}`} onMouseMove={spotlight} key={project.number}>
            <div className="work-art"><span>{project.number}</span><div className="art-shape" /></div>
            <div className="work-meta"><span>{project.tag}</span><h3>{project.title}</h3><p>{project.description}</p><button aria-label={`查看 ${project.title}`}>↗</button></div>
          </article>)}
        </div>
      </section>

      <section className="ai-case-section section reveal" data-reveal id="ai-workflow">
        <div className="shell ai-case-heading">
          <div className="section-label"><span>04</span> AI WORKFLOW</div>
          <div><p className="ai-case-kicker">COMFYUI / IPADAPTER / PROMPT ENGINEERING</p><h2>让创意从想法<br />变成<em>可复用的流程。</em></h2></div>
        </div>
        <div className="shell ai-case-feature">
          <div className="ai-case-copy"><span>AI PRACTICE</span><h3>ComfyUI<br />工作流实践</h3><p>基于节点式工作流完成图像生成、参考图一致性、人物面部适配与模型选择等基础任务，理解提示词、采样与模型配置之间的协作关系。</p><div className="ai-case-tags"><b>COMFYUI</b><b>IPADAPTER</b><b>MODEL CONFIG</b><b>PROMPT</b></div></div>
          <div className="ai-case-cover"><img src="/ai-workflow/workflow-cover.png" alt="AIGC 工作流封面" /></div>
        </div>
        <div className="shell ai-shot-grid">
          <figure className="ai-shot interactive-card ai-shot-wide" onMouseMove={spotlight}><img src="/ai-workflow/face-reference-workflow.png" alt="人物参考图与 FaceID 工作流" /><figcaption><span>01</span> Face Reference / 人物参考一致性</figcaption></figure>
          <figure className="ai-shot interactive-card" onMouseMove={spotlight}><img src="/ai-workflow/product-consistency-workflow.png" alt="产品一致性工作流" /><figcaption><span>02</span> Product Consistency / 产品图生成</figcaption></figure>
          <figure className="ai-shot interactive-card" onMouseMove={spotlight}><img src="/ai-workflow/portrait-workflow.png" alt="人物图生成工作流" /><figcaption><span>03</span> Portrait Generation / 人像生成</figcaption></figure>
          <figure className="ai-shot interactive-card ai-shot-model" onMouseMove={spotlight}><img src="/ai-workflow/model-workflow.png" alt="模型选择与采样参数设置" /><figcaption><span>04</span> Model Configuration / 模型与采样</figcaption></figure>
        </div>
      </section>

      <section className="case-section section reveal" data-reveal id="case-study">
        <div className="shell case-heading">
          <div className="section-label"><span>05</span> CASE STUDY</div>
          <div><p className="case-kicker">HOSPITAL SYSTEM OPERATIONS</p><h2>把系统运行<br />变得<em>清晰有序。</em></h2></div>
        </div>
        <div className="shell case-feature">
          <div className="case-cover"><img src="/case-study/hospital-cover.png" alt="医院系统运维案例封面" /></div>
          <div className="case-summary"><span>2025.09 — 2025.12</span><h3>医院系统<br />数据与运维实践</h3><p>在郑州仁康医院实习期间，协助整理系统运行数据及问题反馈，参与数据统计、权限与基础信息维护，并推动问题闭环。</p><div className="case-tags"><b>EXCEL</b><b>DATA OPS</b><b>SYSTEM SUPPORT</b></div></div>
        </div>
        <div className="shell case-grid">
          <figure className="case-shot interactive-card shot-dashboard" onMouseMove={spotlight}><img src="/case-study/hospital-dashboard.png" alt="医院系统数据概览界面" /><figcaption><span>01</span> 数据概览 / 运行指标</figcaption></figure>
          <figure className="case-shot interactive-card shot-users" onMouseMove={spotlight}><img src="/case-study/hospital-users.png" alt="医院系统用户管理界面" /><figcaption><span>02</span> 用户管理 / 权限维护</figcaption></figure>
          <figure className="case-shot interactive-card shot-schedule" onMouseMove={spotlight}><img src="/case-study/hospital-schedule.png" alt="医院系统医生排班管理界面" /><figcaption><span>03</span> 排班管理 / 问题跟踪</figcaption></figure>
          <figure className="case-shot interactive-card shot-info" onMouseMove={spotlight}><img src="/case-study/hospital-info.png" alt="医院信息管理界面" /><figcaption><span>04</span> 基础信息 / 系统维护</figcaption></figure>
        </div>
      </section>

      <section className="strengths-section section shell reveal" data-reveal id="strengths">
        <div className="strengths-top"><div className="section-label"><span>06</span> CAPABILITIES</div><p>具备 CET-6 英文读写能力，跨越代码、数据与创意工具<br />让技术创造更大的确定性。</p></div>
        <div className="skill-grid">
          {skills.map(([index, title, copy]) => <article className="skill-card interactive-card" onMouseMove={spotlight} key={index}><span>{index}</span><h3>{title}</h3><p>{copy}</p><i>↗</i></article>)}
        </div>
      </section>

      <footer className="contact-section reveal" data-reveal id="contact">
        <div className="contact-orb orb-a" /><div className="contact-orb orb-b" />
        <div className="shell contact-inner">
          <p className="eyebrow">07 · LET&apos;S CONNECT</p>
          <h2>有想法？<br /><i>一起实现。</i></h2>
          <div className="contact-details"><a className="mail-link" href="mailto:1875603379@qq.com">1875603379@qq.com <span>↗</span></a><a className="phone-link" href="tel:15958838070">159 5883 8070</a><p>浙江省杭州市 / 中国</p></div>
          <div className="footer-line"><span>唐嘉硕 · AI 编程工程师</span><span>杭州 / 中国</span><span>© 2026</span></div>
        </div>
      </footer>
    </main>
  );
}
