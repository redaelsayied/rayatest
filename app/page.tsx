"use client";

import { useState } from "react";

type Language = "en" | "ar";

type CopyBlock = {
  title: string;
  body: string;
  highlight?: string;
};

type MatrixRow = {
  risk: string;
  environment: string;
  response: string;
};

type EvidenceItem = {
  title: string;
  body: string;
  meta: string;
};

const content = {
  en: {
    langLabel: "English",
    langToggle: "العربية",
    navMeta: "Systems Integrity",
    navLocation: "Middle East + Global",
    hero: {
      eyebrow: "Risk awareness",
      headline:
        "Fire risk is an engineering variable. Institutional continuity depends on controlling it.",
      lede:
        "Raya Safety designs and integrates enterprise fire safety systems that map exposure, isolate failure, and secure operational continuity for critical facilities.",
      metrics: [
        {
          title: "Coverage",
          value: "Multi-sector deployments",
          body: "Industrial, commercial, and governmental infrastructure."
        },
        {
          title: "Compliance",
          value: "Regulatory alignment",
          body: "Regional codes, international standards, and lifecycle audits."
        },
        {
          title: "Continuity",
          value: "Operational resilience",
          body: "Systems engineered for redundancy and rapid response."
        }
      ]
    },
    sections: [
      {
        title: "Failure consequence exposure",
        body:
          "A single unmitigated ignition point propagates into operational shutdown, asset loss, and regulatory breach. Our platform surfaces exposure pathways before they become systemic failures.",
        highlight:
          "Safety governance is measured by how quickly failure is isolated, not by how long it is avoided."
      },
      {
        title: "Raya Safety as system integrator",
        body:
          "We orchestrate detection, suppression, alarm, and evacuation as a unified control system. Each component is calibrated to behave as part of a single response architecture.",
        highlight:
          "Integration is not procurement. It is orchestration across sensors, logic, and response pathways."
      },
      {
        title: "Response engineering",
        body:
          "Capabilities are organized by failure taxonomy and environmental context. This structure aligns stakeholders around the critical question: what is the failure mode and how is it contained?"
      }
    ],
    matrix: [
      {
        risk: "Combustible load",
        environment: "High-density storage + logistics",
        response:
          "Pre-action suppression with zoned activation, layered detection, and smoke extraction logic."
      },
      {
        risk: "Electrical failure",
        environment: "Mission-critical plant rooms",
        response:
          "Clean agent suppression with redundant notification loops and isolated shutdown sequencing."
      },
      {
        risk: "Process ignition",
        environment: "Industrial production lines",
        response:
          "Foam systems, deluge containment, and automated isolation of fuel sources."
      }
    ],
    evidence: {
      title: "Control evidence",
      intro:
        "Authority is established through compliance evidence, not promotional galleries. Each deployment is documented against regulatory and operational expectations.",
      items: [
        {
          title: "Government infrastructure retrofit",
          body:
            "Multi-site alarm and suppression re-architecture aligned to civil defense directives and operational continuity plans.",
          meta: "Scope: 12 facilities · Standards: NFPA + regional codes"
        },
        {
          title: "Industrial energy campus",
          body:
            "Integrated detection, evacuation, and suppression with system-wide control logic and commissioning oversight.",
          meta: "Scope: 180,000 m² · Certifications: FM Global readiness"
        },
        {
          title: "Critical healthcare network",
          body:
            "Phased modernization with zero-downtime cutover strategy and redundant monitoring layers.",
          meta: "Scope: 24/7 operations · Compliance: JCI safety protocols"
        }
      ]
    },
    stakeholders: {
      title: "Stakeholder responsibility",
      body:
        "Decision-makers are custodians of risk. This platform is engineered for operators who own continuity and compliance.",
      items: [
        {
          title: "Infrastructure authorities",
          body: "Regional oversight bodies and regulatory compliance leaders."
        },
        {
          title: "Facility directors",
          body: "Operational leaders accountable for uptime, safety, and risk posture."
        },
        {
          title: "Project delivery executives",
          body: "Owners of capital programs requiring certified systems integration."
        }
      ]
    },
    cta: {
      title: "Decisive engagement",
      body:
        "Begin with a structured risk review and system mapping session led by our engineering team.",
      link: "Engage Raya Safety"
    }
  },
  ar: {
    langLabel: "العربية",
    langToggle: "English",
    navMeta: "سلامة الأنظمة",
    navLocation: "الشرق الأوسط + عالمي",
    hero: {
      eyebrow: "وعي المخاطر",
      headline:
        "مخاطر الحريق متغير هندسي. استمرارية المؤسسة تعتمد على التحكم به.",
      lede:
        "تقوم راية للسلامة بتصميم ودمج أنظمة سلامة الحريق المؤسسية لرسم خرائط التعرض، عزل الأعطال، وضمان استمرارية التشغيل للمنشآت الحرجة.",
      metrics: [
        {
          title: "نطاق التغطية",
          value: "تنفيذ متعدد القطاعات",
          body: "منشآت صناعية وتجارية وحكومية."
        },
        {
          title: "الامتثال",
          value: "مواءمة تنظيمية",
          body: "اللوائح الإقليمية والمعايير الدولية وتدقيقات دورة الحياة."
        },
        {
          title: "الاستمرارية",
          value: "مرونة تشغيلية",
          body: "أنظمة مصممة للتكرار والاستجابة السريعة."
        }
      ]
    },
    sections: [
      {
        title: "كشف تبعات الفشل",
        body:
          "نقطة اشتعال غير مسيطر عليها تتحول إلى توقف تشغيلي وخسائر أصول ومخالفات تنظيمية. منصتنا تكشف مسارات التعرض قبل أن تصبح أعطالاً ممنهجة.",
        highlight:
          "حوكمة السلامة تُقاس بسرعة عزل الفشل وليس بمدة تجنبه."
      },
      {
        title: "راية للسلامة كمكامل أنظمة",
        body:
          "ننسق الكشف والإخماد والإنذار والإخلاء كنظام تحكم واحد. كل عنصر مضبوط للعمل ضمن معمارية استجابة واحدة.",
        highlight:
          "التكامل ليس توريداً، بل تنسيق بين الحساسات والمنطق ومسارات الاستجابة."
      },
      {
        title: "هندسة الاستجابة",
        body:
          "القدرات منظمة وفق تصنيف الأعطال والسياق البيئي. هذا الهيكل يوجه الأطراف المعنية نحو سؤال واحد: ما هو نمط الفشل وكيف يُحتوى؟"
      }
    ],
    matrix: [
      {
        risk: "حمولة قابلة للاشتعال",
        environment: "مخازن كثيفة + لوجستيات",
        response:
          "إخماد مسبق مع تفعيل مناطقي وكشف متعدد الطبقات ومنطق سحب الدخان."
      },
      {
        risk: "فشل كهربائي",
        environment: "غرف تشغيل حرجة",
        response:
          "إخماد نظيف مع حلقات إنذار مزدوجة وتسلسل إيقاف معزول."
      },
      {
        risk: "اشتعال عملياتي",
        environment: "خطوط إنتاج صناعية",
        response:
          "أنظمة رغوية واحتواء تدفقي وعزل آلي لمصادر الوقود."
      }
    ],
    evidence: {
      title: "أدلة التحكم",
      intro:
        "تُثبت السلطة عبر أدلة الامتثال وليس عبر المعارض الترويجية. كل تنفيذ موثق مقابل المتطلبات التنظيمية والتشغيلية.",
      items: [
        {
          title: "تحديث بنية تحتية حكومية",
          body:
            "إعادة هندسة الإنذار والإخماد لعدة مواقع وفق توجيهات الدفاع المدني وخطط استمرارية التشغيل.",
          meta: "النطاق: 12 منشأة · المعايير: NFPA + لوائح إقليمية"
        },
        {
          title: "مجمع طاقة صناعي",
          body:
            "تكامل الكشف والإخلاء والإخماد بمنطق تحكم موحد وإشراف على التشغيل والتسليم.",
          meta: "النطاق: 180,000 م² · الشهادات: جاهزية FM Global"
        },
        {
          title: "شبكة رعاية صحية حرجة",
          body:
            "تحديث مرحلي باستراتيجية تحويل دون توقف وطبقات مراقبة مزدوجة.",
          meta: "النطاق: تشغيل 24/7 · الامتثال: بروتوكولات JCI"
        }
      ]
    },
    stakeholders: {
      title: "مسؤولية أصحاب القرار",
      body:
        "صناع القرار هم أمناء المخاطر. هذه المنصة مصممة للمشغلين الذين يمتلكون الاستمرارية والامتثال.",
      items: [
        {
          title: "الجهات التنظيمية",
          body: "هيئات الإشراف الإقليمية وقادة الامتثال."
        },
        {
          title: "مديرو المنشآت",
          body: "قادة التشغيل المسؤولون عن الجاهزية والسلامة."
        },
        {
          title: "قيادات تنفيذ المشاريع",
          body: "مالكو برامج رأس المال الذين يتطلبون تكاملاً معتمداً للأنظمة."
        }
      ]
    },
    cta: {
      title: "تواصل حاسم",
      body:
        "ابدأ بمراجعة مخاطر منظمة وجلسة رسم خريطة الأنظمة بقيادة فريقنا الهندسي.",
      link: "التواصل مع راية للسلامة"
    }
  }
};

function SectionBlock({
  title,
  body,
  highlight,
  dir,
  reverse = false
}: CopyBlock & { dir: "ltr" | "rtl"; reverse?: boolean }) {
  return (
    <section className="section">
      <div className="container">
        <div className={`section-grid ${reverse ? "reverse" : ""}`} dir={dir}>
          <h2 className="section-title">{title}</h2>
          <div className="section-copy">
            <p>{body}</p>
            {highlight ? (
              <div className="tension-block" dir={dir}>
                <p>{highlight}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const lang = content[language];
  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <div className="global-shell" dir={dir}>
      <header className="nav">
        <div className="container nav-inner">
          <div className="brand">
            <span>{lang.navMeta}</span>
            <strong>RAYA SAFETY</strong>
          </div>
          <div className="nav-controls">
            <span>{lang.navLocation}</span>
            <button
              className="lang-toggle"
              onClick={() =>
                setLanguage((prev) => (prev === "en" ? "ar" : "en"))
              }
              type="button"
            >
              {lang.langToggle}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero" dir={dir}>
          <div className="container">
            <div className="hero" dir={dir}>
              <div>
                <span className="eyebrow">{lang.hero.eyebrow}</span>
                <h1 className="headline">{lang.hero.headline}</h1>
                <p className="lede">{lang.hero.lede}</p>
              </div>
              <aside className="hero-aside">
                {lang.hero.metrics.map((metric) => (
                  <div className="kpi" key={metric.title}>
                    <strong>{metric.title}</strong>
                    <span>{metric.value}</span>
                    <span>{metric.body}</span>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </section>

        <SectionBlock
          title={lang.sections[0].title}
          body={lang.sections[0].body}
          highlight={lang.sections[0].highlight}
          dir={dir}
        />

        <SectionBlock
          title={lang.sections[1].title}
          body={lang.sections[1].body}
          highlight={lang.sections[1].highlight}
          dir={dir}
          reverse
        />

        <SectionBlock
          title={lang.sections[2].title}
          body={lang.sections[2].body}
          dir={dir}
        />

        <section className="section">
          <div className="container">
            <div className="section-grid" dir={dir}>
              <h2 className="section-title">
                {language === "en"
                  ? "Decision support matrix"
                  : "مصفوفة دعم القرار"}
              </h2>
              <div className="matrix">
                {lang.matrix.map((row: MatrixRow) => (
                  <div className="matrix-row" key={row.risk}>
                    <strong>{row.risk}</strong>
                    <span>{row.environment}</span>
                    <span>{row.response}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-grid reverse" dir={dir}>
              <div className="evidence">
                <h2 className="section-title">{lang.evidence.title}</h2>
                <p className="section-copy">{lang.evidence.intro}</p>
                {lang.evidence.items.map((item: EvidenceItem) => (
                  <div className="evidence-item" dir={dir} key={item.title}>
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                    <span>{item.meta}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="section-title">
                  {language === "en"
                    ? "Evidence hierarchy"
                    : "هرمية الأدلة"}
                </h3>
                <div className="section-copy">
                  <p>
                    {language === "en"
                      ? "Compliance, commissioning, and operational documentation are treated as primary design outputs. Every record closes the loop between risk assessment and verified response."
                      : "تُعامل وثائق الامتثال والتشغيل والاعتماد كمخرجات تصميم أساسية. كل سجل يغلق الحلقة بين تقييم المخاطر والاستجابة المثبتة."}
                  </p>
                  <p>
                    {language === "en"
                      ? "This structure gives decision-makers a single source of truth for audit readiness and operational continuity."
                      : "يمنح هذا الهيكل صناع القرار مرجعاً واحداً جاهزاً للتدقيق واستمرارية التشغيل."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-grid" dir={dir}>
              <div>
                <h2 className="section-title">{lang.stakeholders.title}</h2>
                <p className="section-copy">{lang.stakeholders.body}</p>
              </div>
              <div className="stakeholders">
                {lang.stakeholders.items.map((item) => (
                  <div className="stakeholder" key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.body}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="cta">
              <h2 className="section-title">{lang.cta.title}</h2>
              <p className="section-copy">{lang.cta.body}</p>
              <a href="mailto:engage@rayasafety.com">{lang.cta.link}</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          {language === "en"
            ? "Raya Safety. Engineering-grade fire safety systems across institutional and industrial environments."
            : "راية للسلامة. أنظمة سلامة حريق هندسية للمؤسسات والبيئات الصناعية."}
        </div>
      </footer>
    </div>
  );
}
