// utils/createBlock.ts
import { BlockType } from "@/schemas/BlockSchemas"
import { Block } from "@/types/block"
import { nanoid } from "nanoid"
import { v4 as uuid } from "uuid"

export function createBlock(block_type: BlockType): Block {
  switch (block_type) {
    case "header":
      return {
        id: uuid(),
        block_type: "header",
        position: 0,
        content: {
          logoText: "https://placehold.co/600x150/png?text=Add+Asset",
          sticky: true,
          navLinks: [
            {
              id: "1",
              label: "What is Builder?",
              url: "#about",
              target: "_blank",
            },
            {
              id: "2",
              label: "Pathways",
              url: "#howwehelp",
              target: "_blank",
            },
            {
              id: "3",
              label: "Who it's for",
              url: "#whofor",
              target: "_blank",
            },
            {
              id: "3",
              label: "Benefits",
              url: "#benefits",
              target: "_blank",
            },
          ],
          cta: {
            label: "Join the Waitlist",
            type: "button",
            url: "/waitlist",
          },
        },
      }

    case "footer":
      return {
        id: uuid(),
        block_type: "footer",
        position: 1,
        content: {
          logo: "https://placehold.co/800x500/png?text=Add+Asset",
          copyright: "© 2026 My Company Pty Ltd",
          policy: {
            name: "Privacy Policy & Cookies",
            url: "/policy",
          },
          socials: [
            {
              icon: "https://placehold.co/800x500/png?text=Add+Asset",
              url: "/instagram",
              target: "_blank",
            },
            {
              icon: "https://placehold.co/800x500/png?text=Add+Asset",
              url: "/instagram",
              target: "_blank",
            },
            {
              icon: "https://placehold.co/800x500/png?text=Add+Asset",
              url: "/linkedin",
              target: "_blank",
            },
          ],
          navLinks: [
            {
              id: "1",
              label: "What We Do",
              url: "",
              target: "_blank",
            },
            {
              id: "2",
              label: "Get a Free Consultation",
              url: "",
              target: "_blank",
            },
            {
              id: "3",
              label: "When Should I Seek Support?",
              url: "",
              target: "_blank",
            },
            { id: "4", label: "Testimonials", url: "", target: "_blank" },
            { id: "5", label: "FAQ", url: "", target: "_blank" },
          ],
        },
      }
    case "hero_centered_with_image":
      return {
        id: uuid(),
        block_type: "hero_centered_with_image",
        position: 1,
        content: {
          center_image: "https://placehold.co/1000x1000/png?text=Add+Asset",
          left_image: "https://placehold.co/1170/png?text=Add+Asset",
          right_image: "https://placehold.co/1000x1600/png?text=Add+Asset",
          headline:
            "Streamlined solutions for operations, workflow & productivity.",
          subhead:
            "Instant insights across your entire business process and industry standards, tailored to your specific needs and goals. ",
          cta: {
            type: "button",
            label: "Get Started",
            url: "cta",
          },
        },
      }
    case "email_capture":
      return {
        id: uuid(),
        block_type: "email_capture",
        position: 1,
        content: {
          coverImage: "https://placehold.co/1000x1000/png?text=Add+Asset",
          headline: "Be the first to experience what's coming.",
          subheading:
            "Join the waitlist to receive early access, exclusive previews and product updates as soon as they become available.",
          buttonLabel: "Sign Up",
          inputLabel: "Business Email",
        },
      }
    case "intro":
      return {
        id: uuid(),
        block_type: "intro",
        position: 1,
        content: {
          eyebrowLabel: "What We Do",
          headline:
            "Comprehensive business intelligence powered by industry standards, best practices, regulatory frameworks and operational expertise.",
          body: "Upload your documents or enter your details, and our platform reviews your information against relevant industry standards and regulatory requirements. The system highlights risks, identifies potential issues, and provides clear guidance to help you move your project forward with confidence before submission.",
        },
      }
    case "alternating_image":
      return {
        id: uuid(),
        block_type: "alternating_image",
        position: 1,
        content: {
          eyebrowLabel: "Solutions",
          headline: "A Single Platform for every Workflow",
          lists: [
            {
              id: "1",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
              heading: "Strategy",
              body: "Our platform identifies applicable frameworks, operational controls, organisational constraints, and process classifications in line with industry requirements — helping streamline approvals and decision-making while reducing time delays and unnecessary costs.",
              cta: { label: "", type: "button", url: "" },
            },
            {
              id: "2",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
              heading: "Operations",
              body: "Reviews operational documents and plans against applicable frameworks, process controls, and organisational guidelines to identify compliance requirements for a complete submission — reducing revision requests and supporting a more efficient approval process.",
              cta: { label: "", type: "button", url: "" },
            },
            {
              id: "3",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
              heading: "Delivery",
              body: "Reviews project plans and supporting documentation against industry standards, applicable regional variations, and accessibility requirements to identify compliance requirements early — helping reduce revisions and support a more efficient certification process.",
              cta: { label: "", type: "button", url: "" },
            },
          ],
        },
      }
    case "audience_tab":
      return {
        id: uuid(),
        block_type: "audience_tab",
        position: 1,
        content: {
          image: "https://placehold.co/1000x1000/png?text=Add+Asset",
          heading: "Empowering the Teams That Drive Business Forward",
          lists: [
            {
              id: "1",
              label: "Executives",
              body: "From early planning to pre-launch reviews, executives get instant clarity on strategy, organisational constraints, operational risks and required approvals. Our platform helps identify issues earlier, reduce revision cycles, and make smarter decisions before committing time and budget. Get the confidence you need to move a project forward without delays or surprises.",
            },
            {
              id: "2",
              label: "Project Managers",
              body: "Our platform supports managers with automated workflow reviews, detailed process insights, and AI-generated checklists that highlight gaps and missing information. Instead of manually cross-referencing standards, managers can focus on strategy and communication while the system handles the heavy lifting. Deliver more accurate, more consistent project documentation from the start.",
            },
            {
              id: "3",
              label: "Analysts & Consultants",
              body: "Consulting teams can access early feedback and regulatory insights before reports are finalised, helping avoid costly reworks and unnecessary iterations. Our platform reviews submitted documents, identifies compliance risks and aligns outputs with both industry guidelines and operational requirements. You'll spend less time checking and more time delivering.",
            },
            {
              id: "4",
              label: "Reviewers",
              body: "Reviewers receive cleaner, more complete submissions from the outset. Our platform helps identify issues at the documentation stage, reducing follow-up requests and accelerating the assessment process. With clearer documentation and fewer missing elements, reviewers can maintain accuracy and efficiency without the usual back-and-forth.",
            },
          ],
        },
      }
    case "symptom_checklist":
      return {
        id: uuid(),
        block_type: "symptom_checklist",
        position: 1,
        content: {
          image: "https://placehold.co/1000x1000/png?text=Add+Asset",
          eyebrowLabel: "Helping Businesses Move Forward.",
          heading: "When Should I Seek Support?",
          subheading:
            "If your business is experiencing any of the following, now is the time to take action:",
          lists: [
            {
              id: "1",
              icon: "https://placehold.co/600x400/png?text=Add+Asset",
              heading: "Inability to meet operational deadlines on time",
              body: "Missed targets or delayed deliverables are often the earliest indicators of deeper organisational issues that require immediate assessment.",
            },
            {
              id: "2",
              icon: "https://placehold.co/600x400/png?text=Add+Asset",
              heading: "Persistent resource or capacity shortages",
              body: "Ongoing resource constraints signal structural problems that can escalate quickly without targeted intervention.",
            },
            {
              id: "3",
              icon: "https://placehold.co/600x400/png?text=Add+Asset",
              heading: "Rising costs, inefficiencies or compliance pressure",
              body: "Increasing operational burdens or regulatory obligations place leadership at heightened risk and reduce the options available for recovery.",
            },
            {
              id: "4",
              icon: "https://placehold.co/600x400/png?text=Add+Asset",
              heading:
                "Escalating disputes or formal complaints from stakeholders",
              body: "Formal pressure from stakeholders suggests the situation is entering a critical phase where professional intervention is essential.",
            },
            {
              id: "5",
              icon: "https://placehold.co/600x400/png?text=Add+Asset",
              heading:
                "Difficulty retaining talent or maintaining team performance",
              body: "When teams lose confidence, it's a clear warning sign that the business may be approaching an unsustainable operational threshold.",
            },
          ],
          cta: {
            label: "Take Control of My Business",
            type: "button",
            url: "",
          },
        },
      }
    case "testimonials":
      return {
        id: uuid(),
        block_type: "testimonials",
        position: 1,
        content: {
          eyebrowLabel: "Proven Results, Happy Clients",
          heading: "15+ Years Combined Experience",
          lists: [
            {
              id: "1",
              quote: `"Exceptional service from start to finish. The team understood our challenges immediately and delivered practical solutions that made a measurable difference to our bottom line."`,
              name: "Technology Sector",
              role: "Chief Executive",
            },
            {
              id: "2",
              quote: `"We were facing a critical decision with very little time. The guidance we received was straightforward, strategic and exactly what our leadership team needed to move forward."`,
              name: "Logistics Group",
              role: "Operations Director",
            },
            {
              id: "3",
              quote: `"From our very first consultation, we knew we were in good hands. The insights provided were invaluable and the outcomes far exceeded what we thought was possible given our circumstances."`,
              name: "Healthcare Services Group",
              role: "Managing Director",
            },
          ],
        },
      }
    case "stats_counter":
      return {
        id: uuid(),
        block_type: "stats_counter",
        position: 1,
        content: {
          heading: "The platform built for clarity, efficiency and results",
          lists: [
            {
              id: "1",
              data: "92%",
              label: "Higher client satisfaction rates",
              description:
                "Over 3,800 successful outcomes delivered across the platform.",
            },
            {
              id: "2",
              data: "4x",
              label: "Faster turnaround on deliverables",
              description:
                "Complete tasks and switch between projects up to 4x faster. Processing times reduced from several minutes down to under 30 seconds.",
            },
            {
              id: "3",
              data: "47%",
              label: "Growing more capable every month",
              description:
                "We've tripled the number of platform improvements and ship updates 47% faster from concept to deployment. See what's new.",
            },
          ],
        },
      }
    case "faq":
      return {
        id: uuid(),
        block_type: "faq",
        position: 1,
        content: {
          heading: "Frequently Asked Questions",
          lists: [
            {
              id: "1",
              question: "What does your onboarding process look like?",
              answer:
                "Our onboarding is straightforward and guided from start to finish. Once you sign up, a dedicated team member walks you through setup, configuration and your first key milestones.",
            },
            {
              id: "2",
              question: "How quickly can I get started?",
              answer:
                "Most clients are fully operational within 24 hours, with same-day access available for time-sensitive requirements.",
            },
            {
              id: "3",
              question: "Is my data secure and private?",
              answer:
                "Yes. All data is encrypted and handled in strict accordance with industry security standards and privacy regulations.",
            },
            {
              id: "4",
              question: "Is this suitable for small businesses?",
              answer:
                "Our platform is designed for growing and established businesses of all sizes, and we assess each engagement individually to ensure the right fit.",
            },
            {
              id: "5",
              question: "Am I locked into a long-term contract?",
              answer:
                "No. We offer flexible arrangements with no lock-in commitments. You can scale up, down or exit at any time based on your needs.",
            },
            {
              id: "6",
              question: "What do I need to provide to get started?",
              answer:
                "Basic organisational information and a brief discovery call with our team. We take care of the rest and guide you through each step.",
            },
          ],
        },
      }
    case "hero_split_with_form":
      return {
        id: uuid(),
        block_type: "hero_split_with_form",
        position: 1,
        content: {
          image: "https://placehold.co/1000x1400/png?text=Add+Asset",
          headline: "Struggling to Keep Your Business on Track? We Can Help.",
          subhead:
            "We offer professional, confidential and independent guidance to business owners and leadership teams navigating cash-flow challenges, operational hurdles, and strategic uncertainty.",
          cta: [
            {
              input: "Secondary",
              label: "Learn More",
              type: "link",
              url: "/",
            },
            {
              input: "Primary",
              label: "Get a Free Consultation",
              type: "link",
              url: "/",
            },
          ],
          trustTick: [
            {
              label: "Expert Guidance",
            },
            {
              label: "Strategic Planning",
            },
            {
              label: "Business Recovery",
            },
          ],
        },
      }
    case "logo_bar":
      return {
        id: uuid(),
        block_type: "logo_bar",
        position: 1,
        content: {
          heading: "Trusted by more than 10,000 growing businesses",
          lists: [
            {
              id: "1",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
            },
            {
              id: "2",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
            },
            {
              id: "3",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
            },
            {
              id: "4",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
            },
            {
              id: "5",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
            },
            {
              id: "6",
              image: "https://placehold.co/1000x1000/png?text=Add+Asset",
            },
          ],
        },
      }
    case "feature_grid":
      return {
        id: uuid(),
        block_type: "feature_grid",
        position: 1,
        content: {
          eyebrowLabel: "What We Do",
          headline:
            "Comprehensive business intelligence powered by industry standards, best practices, regulatory frameworks and operational expertise.",
          body: "Upload your documents or enter your details, and our platform reviews your information against relevant industry standards and regulatory requirements. The system highlights risks, identifies potential issues, and provides clear guidance to help you move your project forward with confidence before submission.",
          lists: [
            {
              id: "1",
              icon: "https://placehold.co/1000x1000/png?text=Add+Asset",
              heading: "Comprehensive standards & regulatory checks",
              body: "Automatically review documents against industry frameworks, guidelines and compliance rules.",
            },
            {
              id: "2",
              icon: "https://placehold.co/1000x1000/png?text=Add+Asset",
              heading: "Early identification of risks and issues",
              body: "Spot problems before they become costly revisions or escalations.",
            },
            {
              id: "3",
              icon: "https://placehold.co/1000x1000/png?text=Add+Asset",
              heading: "Actionable insights and summaries",
              body: "Clear guidance to help you prepare stronger, more accurate deliverables.",
            },
            {
              id: "4",
              icon: "https://placehold.co/1000x1000/png?text=Add+Asset",
              heading: "Built for the entire project team",
              body: "Managers, analysts, designers and stakeholders — all supported.",
            },
          ],
        },
      }
    case "lead_form":
      return {
        id: uuid(),
        block_type: "lead_form",
        position: 1,
        content: {
          headline: "Get in Touch",
          subhead: "We'd love to hear from you",
          privacy: "Encrypted Connection. Your privacy is fully protected.",
          fields: {
            firstName: {
              value: "",
              show: true,
            },
            lastName: {
              value: "",
              show: true,
            },
            phone: {
              value: "",
              show: true,
            },
            email: {
              value: "",
              show: true,
            },
            state: {
              value: "",
              show: true,
            },
            message: {
              value: "",
              show: true,
            },
          },
          cta: {
            type: "button",
            label: "Send Message",
            url: "cta",
          },
        },
      }
    case "navbar":
      return {
        id: uuid(),
        block_type: "navbar",
        position: 1,
        content: {
          logoText: "https://placehold.co/1000x500/png?text=Add+Asset",
          navLinks: [
            {
              label: "Platform",
              isMegamenu: true,
              column: "2",
              megamenu: [
                {
                  label: "Solutions",
                  children: [
                    {
                      icon: "Zap",
                      label: "Workflow Automation",
                      description:
                        "Connect every tool in your stack with one unified layer.",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "Database",
                      label: "Data Sync",
                      description:
                        "Keep information consistent across every connected system.",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "Users",
                      label: "Team Collaboration",
                      description:
                        "Give everyone real-time visibility into shared work.",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "LineChart",
                      label: "Performance Insights",
                      description:
                        "Track metrics that matter and spot trends early.",
                      url: "/",
                      target: "_blank",
                    },
                  ],
                },
                {
                  label: "By Use Case",
                  children: [
                    {
                      icon: "Layers",
                      label: "Solutions",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "Package",
                      label: "Products",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "BookOpen",
                      label: "Resources",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "Tag",
                      label: "Pricing",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "Building2",
                      label: "Company",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "Briefcase",
                      label: "Careers",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "Handshake",
                      label: "Partners",
                      url: "/",
                      target: "_blank",
                    },
                    {
                      icon: "FileText",
                      label: "Documentation",
                      url: "/",
                      target: "_blank",
                    },
                  ],
                },
              ],
            },
            {
              label: "Resources",
              isMegamenu: true,
              url: "/",
              target: "_blank",
              column: "1",
              megamenu: [
                {
                  label: "",
                  children: [
                    {
                      icon: "BarChart3",
                      label: "Analytics",
                      description:
                        "Real-time dashboards and reporting for your data.",
                      url: "#",
                      target: "_blank",
                    },
                    {
                      icon: "Plug",
                      label: "Integrations",
                      description: "Connect with the tools you already use.",
                      url: "#",
                      target: "_blank",
                    },
                    {
                      icon: "Workflow",
                      label: "Automation",
                      description:
                        "Build workflows that run without manual input.",
                      url: "#",
                      target: "_blank",
                    },
                    {
                      icon: "ShieldCheck",
                      label: "Security",
                      description:
                        "Enterprise-grade controls to keep your data safe.",
                      url: "#",
                      target: "_blank",
                    },
                  ],
                },
              ],
            },
            {
              label: "Developer",
              isMegamenu: false,
              url: "/",
              target: "_blank",
            },
          ],
          cta: [
            {
              variant: "outline",
              label: "Sign In",
              url: "/",
            },
            {
              variant: "default",
              label: "Get Started",
              url: "/",
            },
          ],
        },
      }
    case "hero":
      return {
        id: uuid(),
        block_type: "hero",
        position: 1,
        content: {
          headline:
            "Virtual Engagement Maximized & AI-Powered Content Transformation",
          mainTitle: "Presentation Platform for Marketing Professionals",
          description:
            "Effortlessly Create, Deliver, and Reimagine All-Hands Corporate Meetings",
          cta: [
            {
              input: "Primary",
              label: "Try it firsthand →",
              type: "button",
              url: "/",
            },
            {
              input: "Secondary",
              label: "Schedule a demo",
              type: "button",
              url: "/",
            },
          ],
        },
      }

    default:
      throw new Error(`Unknown block type: ${block_type}`)
  }
}
