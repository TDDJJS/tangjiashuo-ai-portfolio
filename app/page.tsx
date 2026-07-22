"use client";

import { useState } from "react";

const skills = [
  ["01", "AI 协同编程", "熟悉 ChatGPT、Claude Code 与 AI Agent，能将需求拆解、代码生成和调试串成高效工作流。"],
  ["02", "工程化开发", "以 Java、Python 为核心，掌握 Spring Boot、Docker 与 Linux 基础运维，注重可靠交付。"],
  ["03", "数据洞察", "熟悉 SQL、MySQL、Redis 与 Excel 数据处理，能够完成清洗、统计、查询优化和结果表达。"],
  ["04", "AIGC 实践", "具备 ComfyUI 工作流搭建经验，了解模型配置、提示词优化与批量生成的基础方法。"],
];

const projects = [
  { number: "01", title: "AI Workflow", tag: "COMFYUI / PROMPT", className: "work-one" },
  { number: "02", title: "Data Systems", tag: "PYTHON / SQL", className: "work-two" },
  { number: "03", title: "Campus Tools", tag: "JAVA / MYSQL", className: "work-three" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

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
            <button onClick={() => scrollTo("strengths")}>核心优势</button>
          </div>
          <div className="nav-actions">
            <button className="text-button" onClick={() => scrollTo("contact")}>联系我 <span>↗</span></button>
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="打开导航菜单">{menuOpen ? "×" : "☰"}</button>
          </div>
        </nav>

        <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
          {[['关于我', 'about'], ['实践作品', 'works'], ['核心优势', 'strengths'], ['联系我', 'contact']].map(([label, id]) => (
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

      <section className="about-section shell section" id="about">
        <div className="section-label"><span>01</span> PROFILE</div>
        <div className="about-grid">
          <div className="portrait-card">
            <div className="portrait-noise" />
            <div className="portrait-initials">T<br />J<br />S</div>
            <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
            <p>HANGZHOU · CHINA</p>
          </div>
          <div className="about-copy">
            <p className="large-intro">软件工程背景，专注于 <em>AI 协同开发</em>、数据处理与技术支持。在复杂信息中寻找清晰路径，并把想法做成可交付的成果。</p>
            <div className="contact-line"><span>EMAIL</span><a href="mailto:1875603379@qq.com">1875603379@qq.com</a></div>
            <div className="contact-line"><span>PHONE</span><a href="tel:15958838070">159 5883 8070</a></div>
            <div className="numbers">
              <div><b>04</b><span>能力方向</span></div>
              <div><b>06</b><span>英语等级 CET</span></div>
              <div><b>2026</b><span>毕业年份</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="works-section section" id="works">
        <div className="shell works-heading">
          <div className="section-label"><span>02</span> SELECTED WORK</div>
          <h2>不是堆叠技能，<br />而是解决问题。</h2>
        </div>
        <div className="work-strip shell">
          {projects.map((project) => <article className={`work-card ${project.className}`} key={project.number}>
            <div className="work-art"><span>{project.number}</span><div className="art-shape" /></div>
            <div className="work-meta"><span>{project.tag}</span><h3>{project.title}</h3><button aria-label={`查看 ${project.title}`}>↗</button></div>
          </article>)}
        </div>
      </section>

      <section className="strengths-section section shell" id="strengths">
        <div className="strengths-top"><div className="section-label"><span>03</span> CAPABILITIES</div><p>跨越代码、数据与创意工具<br />让技术创造更大的确定性。</p></div>
        <div className="skill-grid">
          {skills.map(([index, title, copy]) => <article className="skill-card" key={index}><span>{index}</span><h3>{title}</h3><p>{copy}</p><i>↗</i></article>)}
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="contact-orb orb-a" /><div className="contact-orb orb-b" />
        <div className="shell contact-inner">
          <p className="eyebrow">04 · LET&apos;S CONNECT</p>
          <h2>有想法？<br /><i>一起实现。</i></h2>
          <a className="mail-link" href="mailto:1875603379@qq.com">1875603379@qq.com <span>↗</span></a>
          <div className="footer-line"><span>唐嘉硕 · AI 编程工程师</span><span>杭州 / 中国</span><span>© 2026</span></div>
        </div>
      </footer>
    </main>
  );
}
