
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Section from './components/Section';
import { EXPERIENCES, LEADERSHIP, ACHIEVEMENTS, SKILLS, PROJECTS, HERO_IMAGES, BLOG_POSTS, EDUCATION, SUMMARY, PROFILE_IMAGE, TALK_SHOWS, AI_SERVICES } from './constants';
import { BlogPost } from './types';

const App: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  
  const whatsappNumber = "8801874767481"; 
  const linkedinUrl = "https://www.linkedin.com/in/minhazulabediin/";
  const emailAddress = "rafiminhaz2018@gmail.com";

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleViewResume = () => {
    const resumeWindow = window.open('', '_blank');
    if (!resumeWindow) {
      alert("Please allow pop-ups to view the resume.");
      return;
    }

    const expHtml = EXPERIENCES.map(exp => `
      <div class="resume-item">
          <div class="item-head">
            <span class="title-bold">■ ${exp.role}, ${exp.company}</span>
            <span class="date-ital">(${exp.period})</span>
          </div>
          <ul class="resume-bullets">
              ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
      </div>
    `).join('');

    const eduHtml = EDUCATION.map(edu => `
      <div class="edu-grid">
          <div class="edu-details">
            <div class="title-bold">■ ${edu.degree}</div>
            <div class="major-text">${edu.major}</div>
            <div class="date-ital">${edu.period}</div>
          </div>
          <div class="edu-score">${edu.score}</div>
      </div>
    `).join('');

    const leadP1Html = LEADERSHIP.slice(0, 1).map(lead => `
      <div class="resume-item">
          <div class="item-head">
            <span class="title-bold">${lead.role}, ${lead.organization}</span>
            <span class="date-ital">(${lead.period})</span>
          </div>
          <ul class="resume-bullets">
              ${lead.achievements.map(a => `<li>${a}</li>`).join('')}
          </ul>
      </div>
    `).join('');

    const leadRemainderHtml = LEADERSHIP.slice(1).map(lead => `
      <div class="resume-item">
          <div class="item-head">
            <span class="title-bold">${lead.role}, ${lead.organization}</span>
            <span class="date-ital">(${lead.period})</span>
          </div>
          <ul class="resume-bullets">
              ${lead.achievements.map(a => `<li>${a}</li>`).join('')}
          </ul>
      </div>
    `).join('');

    const competitionHtml = `
      <ul class="resume-bullets" style="margin-top:5px;">
          ${ACHIEVEMENTS.map(ach => `<li><strong>${ach.title} –</strong> ${ach.description}</li>`).join('')}
          <li>Co-developed an MVP offering ready-to-cook vegetables with pre-mixed spices, targeting busy urban professionals.</li>
      </ul>
    `;

    const skillsHtml = SKILLS.map(cat => `
      <div class="skill-line">
          <strong>• ${cat.title}:</strong> ${cat.skills.join(', ')}
      </div>
    `).join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <title>Mohammad Minhazul Abedin - Resume</title>
          <link href="https://fonts.googleapis.com/css2?family=Times+New+Roman&display=swap" rel="stylesheet">
          <style>
              @page { size: A4; margin: 0; }
              body { font-family: 'Times New Roman', serif; color: #000; background: #525659; margin: 0; padding: 40px 0; }
              .page { background: white; width: 210mm; min-height: 297mm; margin: 0 auto 20mm auto; padding: 15mm 15mm; box-shadow: 0 0 10px rgba(0,0,0,0.5); box-sizing: border-box; position: relative; }
              .header { display: flex; align-items: center; margin-bottom: 20px; border-bottom: 2px solid #000; padding-bottom: 10px; }
              .header-photo { width: 100px; height: 100px; border-radius: 50%; border: 3px solid #2563EB; overflow: hidden; margin-right: 30px; background: #f1f5f9; }
              .header-photo img { width: 100%; height: 100%; object-fit: cover; }
              .header-info { text-align: right; flex-grow: 1; }
              .header-info h1 { margin: 0; font-size: 24px; font-weight: bold; }
              .header-info p { margin: 2px 0; font-size: 13px; }
              .header-info a { color: #000; text-decoration: none; }
              
              .section-title { font-size: 14px; font-weight: bold; border-bottom: 1px solid #000; margin-top: 15px; margin-bottom: 10px; text-transform: uppercase; }
              .summary-text { font-size: 12px; line-height: 1.4; text-align: justify; margin-bottom: 15px; }
              
              .resume-item { margin-bottom: 12px; font-size: 12px; }
              .item-head { display: flex; justify-content: space-between; align-items: baseline; }
              .title-bold { font-weight: bold; }
              .date-ital { font-style: italic; }
              .resume-bullets { margin: 3px 0 0 20px; padding: 0; list-style-type: disc; }
              .resume-bullets li { margin-bottom: 2px; }
              
              .edu-grid { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; font-size: 12px; }
              .edu-details { flex-grow: 1; }
              .major-text { font-size: 11px; margin: 1px 0; }
              .edu-score { font-weight: bold; min-width: 60px; text-align: right; }
              
              .skill-line { font-size: 11.5px; margin-bottom: 5px; line-height: 1.4; }
              .references-grid { display: flex; justify-content: space-between; margin-top: 10px; font-size: 11px; }
              .ref-box { width: 45%; }
              .ref-name { font-weight: bold; margin-bottom: 2px; }
              
              .btn-print { position: fixed; top: 20px; right: 20px; background: #2563EB; color: white; padding: 12px 24px; border-radius: 4px; font-weight: bold; cursor: pointer; border: none; box-shadow: 0 4px 6px rgba(0,0,0,0.3); z-index: 100; }
              @media print { .btn-print { display: none; } body { padding: 0; background: white; } .page { box-shadow: none; margin: 0; width: 100%; page-break-after: always; } }
          </style>
      </head>
      <body>
          <button class="btn-print" onclick="window.print()">PRINT / DOWNLOAD PDF</button>
          
          <div class="page">
              <div class="header">
                  <div class="header-photo"><img src="${PROFILE_IMAGE}" alt="Mohammad Minhazul Abedin"></div>
                  <div class="header-info">
                      <h1>Mohammad Minhazul Abedin</h1>
                      <p>Email - <a href="mailto:rafiminhaz2018@gmail.com">rafiminhaz2018@gmail.com</a></p>
                      <p>Phone - 01874767481</p>
                      <p>Address – Hatirjheel, Modhubag, Dhaka</p>
                      <p>LinkedIn- <a href="https://www.linkedin.com/in/minhazulabediin/">linkedin.com/in/minhazulabediin/</a></p>
                  </div>
              </div>

              <div class="section-title">Professional Summary</div>
              <div class="summary-text">${SUMMARY}</div>

              <div class="section-title">Professional Experience</div>
              ${expHtml}

              <div class="section-title">Education</div>
              ${eduHtml}

              <div class="section-title">Volunteering Experience</div>
              ${leadP1Html}
          </div>

          <div class="page">
              <div style="margin-top: 5mm;"></div>
              ${leadRemainderHtml}

              <div class="section-title">Competitions and Project Accomplishments</div>
              ${competitionHtml}

              <div class="section-title">Training and Certifications</div>
              <ul class="resume-bullets" style="font-size:12px;">
                  <li>Completed an intensive 40-hour leadership development program named Aspire Leaders Program offered by <strong>Harvard Faculties</strong> and Aspire Institute. (May 2025)</li>
                  <li>MSLP presents <strong>career-craft bootcamp</strong>, a one-month-long sales and corporate etiquettes training (February 2024)</li>
              </ul>

              <div class="section-title">Software and AI Proficiency</div>
              ${skillsHtml}

              <div class="section-title">Professional Competencies</div>
              <ul class="resume-bullets" style="font-size:11.5px;">
                <li>Strategic Planning & Execution</li>
                <li>Field Insights & Data-Driven Decision Making</li>
                <li>Cross-functional Collaboration</li>
                <li>Brand Communication & Storytelling</li>
                <li>Analytical Thinking & Problem Solving</li>
              </ul>

              <div class="section-title">Languages</div>
              <ul class="resume-bullets" style="font-size:11.5px;">
                <li>Bengali (Native Proficiency)</li>
                <li>English (Professional Proficiency)</li>
              </ul>

              <div class="section-title">References</div>
              <div class="references-grid">
                  <div class="ref-box">
                      <div class="ref-name">Tajdin Hassan</div>
                      <p>CBO,<br>The Daily Star<br>Phone- 01713246674<br>Email: mdtajdinh@gmail.com</p>
                  </div>
                  <div class="ref-box" style="text-align: right;">
                      <div class="ref-name">Md. Jisan Rahman</div>
                      <p>Business Manager,<br>Consumer Brands, ACI PLC<br>Phone- 01711840072<br>Email: jisan@aci-bd.com</p>
                  </div>
              </div>
          </div>
      </body>
      </html>
    `;
    resumeWindow.document.write(htmlContent);
    resumeWindow.document.close();
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1E293B]">
      <Navbar />

      {/* FLOAT CHAT BUTTON */}
      <a 
        href={`https://wa.me/${whatsappNumber}`} 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-[#2563EB] text-white px-6 py-4 rounded-full shadow-2xl hover:bg-[#1D4ED8] hover:scale-110 transition-all duration-300 transform active:scale-95 group font-bold border-2 border-white/20 animate-pulse"
      >
        <span className="hidden md:block">Talk with Minhaz</span>
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.766-5.764-5.766zm3.394 8.163c-.147.415-.852.757-1.141.771-.29.014-.52.007-.813-.095-.3-.102-.642-.226-1.084-.421-.861-.381-1.398-1.211-1.441-1.267-.043-.057-.313-.416-.313-.803 0-.387.203-.577.275-.655.072-.077.159-.095.21-.095.051 0 .102.001.145.002.046.001.109-.017.171.131.065.155.225.546.245.588.02.042.033.091.006.145-.027.054-.04.088-.081.137-.04.049-.085.109-.121.147-.043.045-.088.093-.038.179.05.085.221.363.475.589.327.291.603.382.688.424.086.042.136.035.187-.023.051-.059.217-.253.275-.339.058-.086.115-.072.195-.043.08.029.505.238.591.281.086.042.144.063.166.099.022.036.022.209-.125.624zm-3.425-14.335c-6.627 0-12 5.373-12 12 0 2.159.57 4.186 1.564 5.94l-1.664 6.06 6.204-1.628c1.705.933 3.659 1.468 5.736 1.468 6.627 0 12-5.373 12-12s-5.373-12-12-12zm0 21.818c-1.92 0-3.716-.51-5.273-1.402l-.378-.218-3.916 1.028 1.047-3.812-.239-.38c-.99-1.576-1.56-3.439-1.56-5.434 0-5.413 4.406-9.818 9.818-9.818s9.818 4.406 9.818 9.818c-.001 5.413-4.407 9.818-9.818 9.818z"/>
        </svg>
      </a>

      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center pt-24 pb-12 px-6 md:px-12 lg:px-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-blue-50/50 to-transparent -z-10"></div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in order-2 lg:order-1">
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-4 leading-[0.95] text-[#0F172A] text-shadow-sm">
              Rafi <br /><span className="text-[#2563EB]">Minhaz</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#475569] font-medium mb-8 leading-tight">
              Growth Strategist | <span className="text-[#0F172A]">Impact Leader</span>
            </p>
            <p className="text-lg text-[#1E293B] mb-10 max-w-lg leading-relaxed">
              {SUMMARY}
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={handleViewResume} className="bg-[#2563EB] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#1D4ED8] shadow-lg shadow-blue-100 transition-all active:scale-95">View Resume</button>
              <button onClick={() => scrollToSection('contact')} className="border-2 border-slate-200 text-[#1E293B] px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:border-[#2563EB] transition-all active:scale-95">Contact Me</button>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-full">
             <div className="w-full aspect-[3/2] lg:aspect-[4/5] bg-slate-200 rounded-[2.5rem] overflow-hidden relative shadow-2xl z-0">
                {HERO_IMAGES.map((img, idx) => (
                  <img 
                    key={idx} 
                    src={img} 
                    alt={`Rafi Minhaz Professional Shot ${idx}`} 
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-1000 ${idx === currentImageIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'}`} 
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 via-transparent to-transparent opacity-60 z-20"></div>
                <div className="absolute bottom-6 left-6 right-6 p-5 glass rounded-2xl border border-white/60 shadow-2xl z-30">
                   <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#2563EB] mb-1.5">Brand Management</p>
                   <p className="text-sm font-bold text-[#0F172A] leading-snug">Proven excellence in national-scale growth strategy.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <Section id="about" className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-1"><h2 className="text-3xl font-extrabold uppercase text-[#0F172A] mb-4">About</h2></div>
          <div className="md:col-span-2"><p className="text-lg text-[#1E293B] leading-relaxed">{SUMMARY}</p></div>
        </div>
      </Section>

      {/* EXPERIENCE SECTION */}
      <Section id="experience" title="Experience" className="bg-[#F9FAFB]">
        <div className="space-y-16">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-4 gap-8 group">
              <div className="md:col-span-1"><p className="text-sm font-black uppercase tracking-widest text-[#2563EB]">{exp.period}</p></div>
              <div className="md:col-span-3">
                <h3 className="text-2xl font-extrabold mb-1 group-hover:text-[#2563EB] transition-colors text-[#0F172A]">{exp.role}</h3>
                <p className="text-lg font-bold text-[#475569] mb-4">{exp.company}</p>
                <ul className="grid grid-cols-1 gap-3">
                  {exp.highlights.map((h, i) => (<li key={i} className="flex gap-3 text-[#1E293B]"><span className="text-[#2563EB] font-bold mt-1">/</span><span>{h}</span></li>))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* LEADERSHIP SECTION */}
      <Section id="leadership" title="Volunteering & Leadership" className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {LEADERSHIP.map((lead, idx) => (
            <div key={idx} className="bg-[#F9FAFB] p-10 rounded-[2.5rem] border border-slate-100 hover:border-[#2563EB]/20 transition-all shadow-sm">
              <div className="mb-6">
                  <h3 className="text-2xl font-extrabold text-[#0F172A]">{lead.role}</h3>
                  <p className="text-lg font-bold text-[#475569] mb-1">{lead.organization}</p>
                  <span className="text-xs font-black text-[#2563EB] bg-blue-50 px-3 py-1 rounded-full uppercase tracking-tighter">{lead.period}</span>
              </div>
              <ul className="space-y-4">
                {lead.achievements.map((ach, i) => (<li key={i} className="flex gap-4 text-sm font-medium text-[#1E293B]"><div className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 flex-shrink-0"></div><span>{ach}</span></li>))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS & CHAMPIONSHIPS SECTION */}
      <Section id="projects" title="Projects & Championships" className="bg-[#F9FAFB]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {ACHIEVEMENTS.map((ach, idx) => (
            <div key={idx} className="p-8 rounded-[2rem] bg-white border border-slate-100 hover:shadow-lg transition-all flex items-start gap-6">
              <div className="w-14 h-14 bg-yellow-50 rounded-2xl flex items-center justify-center text-yellow-600 flex-shrink-0">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z"></path></svg>
              </div>
              <div>
                <span className="inline-block px-3 py-1 bg-yellow-50 text-yellow-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-3">{ach.title}</span>
                <p className="text-lg font-bold text-[#0F172A] leading-tight">{ach.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:shadow-xl transition-all group">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
                <div className="lg:col-span-2">
                  <h3 className="text-3xl font-extrabold text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors">{project.title}</h3>
                  <p className="text-lg font-bold text-[#475569] mb-6">{project.tagline}</p>
                  <p className="text-[#1E293B] mb-8 leading-relaxed max-w-2xl">{project.outcome}</p>
                  <div className="flex flex-wrap gap-4">
                    {project.steps.map((step, sidx) => (
                      <div key={sidx} className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center text-[10px] font-black">{sidx + 1}</span>
                        <span className="text-sm font-bold text-[#64748B]">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-1 p-8 bg-slate-50 rounded-3xl border border-slate-200">
                   <p className="text-xs font-black uppercase tracking-widest text-[#2563EB] mb-4">Project Impact</p>
                   <ul className="space-y-3">
                     <li className="flex gap-3 text-sm font-bold text-[#0F172A]"><svg className="w-4 h-4 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Market Validated</li>
                     <li className="flex gap-3 text-sm font-bold text-[#0F172A]"><svg className="w-4 h-4 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Prototype Ready</li>
                     <li className="flex gap-3 text-sm font-bold text-[#0F172A]"><svg className="w-4 h-4 text-green-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Growth Focused</li>
                   </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CAREER TALK SECTION */}
      <Section id="talks" title="Career Talk with Industry Leaders" className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {TALK_SHOWS.map((talk, idx) => (
            <div key={idx} className="group overflow-hidden rounded-[2.5rem] bg-[#F9FAFB] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col">
              <div className="aspect-video w-full overflow-hidden bg-slate-200 relative">
                <img src={talk.image} alt={talk.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#2563EB] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                    {talk.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-extrabold text-[#0F172A] mb-2 group-hover:text-[#2563EB] transition-colors">{talk.title}</h3>
                <p className="text-sm font-bold text-[#475569] mb-4 italic">Hosted: {talk.guest}</p>
                <p className="text-[#1E293B] leading-relaxed">{talk.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SKILLS SECTION */}
      <Section id="skills" title="Skills & Competencies" className="bg-[#F9FAFB]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILLS.map((cat, idx) => (
            <div key={idx} className="p-10 rounded-[2.5rem] border border-slate-100 bg-white hover:shadow-lg transition-all">
              <h3 className="text-xl font-extrabold text-[#0F172A] mb-6">{cat.title}</h3>
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, i) => (<span key={i} className="px-4 py-2 rounded-xl bg-[#F9FAFB] border border-slate-200 text-sm font-bold text-[#1E293B] group-hover:border-[#2563EB]">{skill}</span>))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* AI SERVICES SECTION */}
      <Section id="ai-services" title="AI Services" className="bg-white">
        <div className="max-w-4xl">
          <h3 className="text-4xl font-extrabold text-[#0F172A] mb-4 tracking-tight leading-tight">
            {AI_SERVICES.tagline}
          </h3>
          <p className="text-xl text-[#475569] mb-12 font-medium">
            {AI_SERVICES.description}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {AI_SERVICES.services.map((service, idx) => (
              <div key={idx} className="p-10 rounded-[2.5rem] bg-[#F9FAFB] border border-slate-100 group hover:border-[#2563EB]/40 transition-all hover:shadow-xl">
                <div className="w-12 h-12 bg-[#2563EB]/10 rounded-xl flex items-center justify-center text-[#2563EB] mb-6 group-hover:bg-[#2563EB] group-hover:text-white transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h4 className="text-2xl font-extrabold text-[#0F172A] mb-3">{service.name}</h4>
                <p className="text-[#475569] leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="p-10 md:p-12 rounded-[3rem] bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <div className="inline-block bg-blue-500 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">Limited Opportunity</div>
              <h4 className="text-3xl font-extrabold mb-4">{AI_SERVICES.offer}</h4>
              <p className="text-blue-100 text-lg mb-8 max-w-xl font-medium">Experience the power of business-tailored AI first-hand. If you see the value, we continue. It's that simple.</p>
              <div className="flex flex-wrap gap-4">
                <a href={AI_SERVICES.bookingLink} target="_blank" rel="noreferrer" className="bg-white text-[#0F172A] px-8 py-4 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all shadow-xl active:scale-95">Book My Free Week</a>
                <div className="flex gap-4">
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" className="bg-white/10 text-white border border-white/20 p-4 rounded-2xl hover:bg-white/20 transition-all">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.766-5.764-5.766zm3.394 8.163c-.147.415-.852.757-1.141.771-.29.014-.52.007-.813-.095-.3-.102-.642-.226-1.084-.421-.861-.381-1.398-1.211-1.441-1.267-.043-.057-.313-.416-.313-.803 0-.387.203-.577.275-.655.072-.077.159-.095.21-.095.051 0 .102.001.145.002.046.001.109-.017.171.131.065.155.225.546.245.588.02.042.033.091.006.145-.027.054-.04.088-.081.137-.04.049-.085.109-.121.147-.043.045-.088.093-.038.179.05.085.221.363.475.589.327.291.603.382.688.424.086.042.136.035.187-.023.051-.059.217-.253.275-.339.058-.086.115-.072.195-.043.08.029.505.238.591.281.086.042.144.063.166.099.022.036.022.209-.125.624zm-3.425-14.335c-6.627 0-12 5.373-12 12 0 2.159.57 4.186 1.564 5.94l-1.664 6.06 6.204-1.628c1.705.933 3.659 1.468 5.736 1.468 6.627 0 12-5.373 12-12s-5.373-12-12-12zm0 21.818c-1.92 0-3.716-.51-5.273-1.402l-.378-.218-3.916 1.028 1.047-3.812-.239-.38c-.99-1.576-1.56-3.439-1.56-5.434 0-5.413 4.406-9.818 9.818-9.818s9.818 4.406 9.818 9.818c-.001 5.413-4.407 9.818-9.818 9.818z"/>
                    </svg>
                  </a>
                  <a href={`mailto:${emailAddress}`} className="bg-white/10 text-white border border-white/20 p-4 rounded-2xl hover:bg-white/20 transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          </div>
        </div>
      </Section>

      {/* BLOG SECTION */}
      <Section id="blog" title="Written Blogs" className="bg-[#F9FAFB]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <div key={idx} className="group bg-white rounded-3xl border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
              <div className="w-full h-48 overflow-hidden bg-slate-200">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#2563EB] bg-blue-50 px-2 py-1 rounded">{post.readTime}</span>
                    <span className="text-xs font-bold text-[#475569]">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0F172A] mb-4 group-hover:text-[#2563EB] transition-colors leading-tight">{post.title}</h3>
                  <p className="text-[#1E293B] text-sm leading-relaxed mb-8 flex-grow line-clamp-3">{post.excerpt}</p>
                  <button onClick={() => setSelectedBlog(post)} className="text-sm font-bold text-[#2563EB] inline-flex items-center gap-2 hover:gap-3 transition-all text-left uppercase tracking-tighter">Read Article <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg></button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* LET'S CONNECT SECTION */}
      <Section id="contact" className="bg-white py-32 border-t border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-extrabold text-[#0F172A] tracking-tighter mb-8 leading-tight">
                Let’s <span className="text-[#2563EB]">Connect.</span>
              </h2>
              <p className="text-xl text-[#475569] mb-12 font-medium">Currently open to brand, marketing, and growth-focused opportunities. Tap any card below to get in touch instantly.</p>
              
              <div className="grid grid-cols-1 gap-6">
                <a href={`mailto:${emailAddress}`} className="flex items-center gap-6 p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200 group hover:border-[#2563EB] transition-all">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-all">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-[#64748B] mb-1">Email Me</p>
                    <p className="text-xl font-extrabold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">{emailAddress}</p>
                  </div>
                </a>

                <a href={linkedinUrl} target="_blank" rel="noreferrer" className="flex items-center gap-6 p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200 group hover:border-[#2563EB] transition-all">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#0A66C2] group-hover:bg-[#0A66C2] group-hover:text-white transition-all">
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-[#64748B] mb-1">LinkedIn Profile</p>
                    <p className="text-xl font-extrabold text-[#0F172A] group-hover:text-[#0A66C2] transition-colors">in/minhazulabediin</p>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="bg-[#F8FAFC] p-12 rounded-[3.5rem] border border-slate-200 shadow-2xl relative">
              <h3 className="text-2xl font-extrabold text-[#0F172A] mb-8">Ready to grow?</h3>
              <div className="flex flex-col gap-6">
                <button 
                    onClick={handleViewResume} 
                    className="w-full bg-[#0F172A] text-white px-8 py-6 rounded-[1.5rem] font-black text-xl hover:bg-[#2563EB] shadow-xl transition-all transform active:scale-95 text-center"
                >
                    VIEW RESUME
                </button>
                <div className="p-8 bg-blue-50/50 rounded-[2rem] border-2 border-dashed border-blue-200 text-center">
                    <p className="text-sm font-bold text-blue-900 mb-2 italic">"Seeking impactful brand and marketing opportunities."</p>
                    <p className="text-xs font-black uppercase tracking-widest text-blue-500">Available immediately</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <footer className="py-12 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold text-[#475569]">© {new Date().getFullYear()} Rafi Minhaz. All rights reserved.</p>
        </div>
      </footer>

      {selectedBlog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 glass">
          <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative animate-fade-in flex flex-col">
            <button 
              onClick={() => setSelectedBlog(null)}
              className="fixed top-6 right-6 md:absolute md:top-8 md:right-8 text-[#475569] hover:text-[#0F172A] transition-colors z-[101] bg-white/80 p-2 rounded-full backdrop-blur-sm"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            {selectedBlog.image && (
                <div className="w-full h-64 md:h-80 relative flex-shrink-0">
                    <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-full object-cover object-top" />
                </div>
            )}
            <div className="p-8 md:p-12 -mt-12 relative z-10 bg-white rounded-t-[3rem]">
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-blue-50 text-[#2563EB] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">{selectedBlog.readTime}</span>
                  <span className="text-sm font-bold text-[#475569]">{selectedBlog.date}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-8 leading-tight tracking-tight">{selectedBlog.title}</h2>
                <div className="text-lg md:text-xl text-[#1E293B] leading-[1.8] whitespace-pre-line font-medium">{selectedBlog.fullContent}</div>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 bg-[#0F172A]/40 backdrop-blur-sm" onClick={() => setSelectedBlog(null)}></div>
        </div>
      )}
    </div>
  );
};

export default App;
