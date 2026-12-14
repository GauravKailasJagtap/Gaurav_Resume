/**
 * Single Source of Truth — Gaurav Jagtap Resume Data
 * --------------------------------------------------------------------------
 * Edit any field below and refresh index.html in your browser.
 * Loaded via standard <script> tag for 100% compatibility with file:// URLs.
 */

window.RESUME_DATA = {
  meta: {
    docId: "GJ-SAE-DS-2026",
    revision: "REV 2.6",
    statusText: "SYSTEM APPLICATION ENGINEER // ACTIVE"
  },

  profile: {
    name: "Gaurav Jagtap",
    monogram: "GJ // SAE",
    title: "System Application Engineer (SAE)",
    subtitle:
      "PSoC™ & Arm® MCU Enablement | Hardware & PCB Design | Power Architecture | Altium Certified Designer",
    location: "Bengaluru, Karnataka, India",
    email: "jagtap.g2000@gmail.com",
    phone: "+91 8600832558",
    careerStartDate: "2021-08-01",
    summary:
      "To leverage my technical expertise and leadership qualities to contribute to both personal and organizational growth, while continuously enhancing my skills and delivering impactful results.",
    // Optional: Add a local photo filename (e.g., "profile.jpg") or leave empty for the custom IC-die monogram
    avatarImage: "",
    // Optional External Links — uncomment and replace URLs to show them in the Hero & Footer
    links: [
      // { label: "LinkedIn", url: "https://www.linkedin.com/in/your-handle", icon: "linkedin" },
      // { label: "GitHub", url: "https://github.com/your-handle", icon: "github" }
    ]
  },

  telemetryKPIs: [
    {
      id: "kpi-experience",
      isDynamicExperience: true,
      fallbackValue: "5+ Years",
      label: "Semiconductor & Hardware Experience",
      detail: "Aug 2021 – Present"
    },
    {
      id: "kpi-employers",
      value: "2 Global Leaders",
      label: "Semiconductor Innovators",
      detail: "Infineon Technologies & Renesas Electronics"
    },
    {
      id: "kpi-altium",
      value: "Altium APAC",
      label: "Certified Designer & Regional Facilitator",
      detail: "Advanced Board Design & Training Lead"
    },
    {
      id: "kpi-e2e",
      value: "End-to-End",
      label: "Hardware Engineering Lifecycle",
      detail: "Schematic, PDN, PCB Layout to Board Bring-Up"
    }
  ],

  experienceFilters: [
    "All",
    "Technical Marketing & SAE",
    "Hardware & PCB",
    "MCU & Firmware",
    "Power & Mixed-Signal"
  ],

  experience: [
    {
      id: "infineon-sae",
      pinCode: "IC-01 // ACTIVE",
      role: "System Application Engineer (SAE)",
      company: "Infineon Technologies India Pvt. Ltd.",
      team: "Technical Marketing (TM) Team (SMD I2C3 TM)",
      duration: "May 2025 – Present",
      location: "Bengaluru, Karnataka",
      isCurrent: true,
      defaultExpanded: true,
      categories: ["Technical Marketing & SAE", "MCU & Firmware"],
      badges: ["Technical Marketing & SAE", "MCU & Firmware", "PSoC™"],
      skills: [
        "Infineon PSoC™",
        "Embedded-C",
        "Embedded Firmware"
      ],
      overview:
        "Driving customer adoption and technical enablement for Infineon's PSoC™ microcontroller portfolio across Industrial, IoT, and Consumer applications.",
      highlights: [
        "Part of Infineon's Technical Marketing (TM) team, driving innovation by showcasing, promoting, and supporting cutting-edge Microcontroller solutions across Industrial, IoT, and Consumer market segments.",
        "Enabling customers to accelerate their solution and system design journey with Infineon's high-performance PSoC™ Microcontrollers for faster development cycles."
      ]
    },
    {
      id: "renesas-ae",
      pinCode: "IC-02 // 3Y 10M",
      role: "Application Engineer",
      company: "Renesas Electronics India Pvt. Ltd.",
      team: "System and Solutions Team",
      duration: "Aug 2021 – May 2025",
      location: "Bengaluru, Karnataka",
      isCurrent: false,
      defaultExpanded: true,
      categories: ["Hardware & PCB", "MCU & Firmware", "Power & Mixed-Signal"],
      badges: ["Hardware & PCB", "MCU & Firmware", "Power & Mixed-Signal"],
      skills: [
        "Renesas RA (Arm® Cortex-M)",
        "STM32 (Arm®)",
        "Renesas GreenPAK™ (Programmable Mixed-Signal ASIC)",
        "Electronics Hardware Design",
        "PCB Design (Altium Designer)",
        "Schematic Capture",
        "MCU Pin Mapping",
        "Circuit Simulation",
        "Power Delivery Network (PDN) Analysis",
        "Gerber Extraction & Fab/Assembly Coordination",
        "Complete Board Bring-Up",
        "Buck Switching Regulators",
        "Boost Switching Regulators",
        "ORing Circuits",
        "LDOs",
        "Load Switches",
        "Embedded-C",
        "Embedded Firmware",
        "e² studio IDE",
        "STM32CubeIDE",
        "UART",
        "I2C",
        "Digilent PMOD™ (2A / 3A / 6A)",
        "Quick Connect Studio",
        "MS Visio System Architecture"
      ],
      overview:
        "Architected monthly Winning Combo system solutions, custom GreenPAK™ mixed-signal ASICs, PMOD™ sensor ecosystems, power subsystems, and end-to-end Altium PCB bring-up.",
      highlights: [
        "Designed and released monthly \"Winning Combo\" (WC) system solutions by authoring technical block diagrams in MS Visio across the Renesas semiconductor portfolio.",
        "Executed full hardware design and board bring-up activities for internal Proof of Concept (PoC) projects.",
        "Developed custom mixed-signal ASIC designs using Renesas's GreenPAK™ programmable mixed-signal IC family.",
        "Adapted Renesas's sensor portfolio to Digilent's PMOD™ standard (Type 2A, 3A, 6A)—formerly known as Renesas's \"Quick Connect Studio\".",
        "Engineered power supply subsystems including Buck & Boost switching regulators, ORing circuits, LDOs, and load switches.",
        "Led end-to-end PCB engineering: circuit simulation, schematic capture, component selection, MCU pin mapping, PCB layout design, Power Delivery Network (PDN) analysis, Gerber/manufacturing file extraction, and fabrication/assembly vendor coordination.",
        "Worked with Arm® architecture microcontrollers (Renesas RA and STM32), programming and debugging in Embedded-C using e² studio and STM32CubeIDE, interfacing over UART and I2C."
      ]
    },
    {
      id: "bsnl-intern",
      pinCode: "IC-00 // INTERN",
      role: "Internship — Telecommunications & Industrial Hardware",
      company: "BSNL Govt. Ltd.",
      team: "Satpur MIDC Facility",
      duration: "Jan 2019 – Apr 2019",
      location: "Satpur MIDC, Nashik",
      isCurrent: false,
      defaultExpanded: false,
      categories: ["Hardware & PCB"],
      badges: ["Hardware & PCB"],
      skills: ["Electronics Hardware Design"],
      overview:
        "Foundational industry internship focused on telecommunications infrastructure and industrial electronics hardware at BSNL Satpur MIDC, Nashik.",
      highlights: [
        "Completed telecommunications & industrial hardware internship at BSNL Govt. Ltd., Satpur MIDC, Nashik."
        // Optional: Add 1–2 specific telecom/lab tasks completed during this internship.
      ]
    }
  ],

  achievements: [
    {
      id: "altium-facilitator",
      badgeType: "facilitator",
      title: "Altium Designer Essentials Training Facilitator",
      date: "May 2024",
      issuer: "Altium / Renesas APAC Region",
      credentialTag: "APAC REGIONAL FACILITATOR",
      description:
        "Completed the Altium Training Facilitator certification program and was selected as an official Training Facilitator for Renesas's APAC Region."
    },
    {
      id: "altium-certified",
      badgeType: "designer",
      title: "Altium Certified Designer",
      date: "Sep 2023",
      issuer: "Altium Designer Advanced Certification",
      credentialTag: "ADVANCED CERTIFICATION",
      description:
        "Earned the Altium Designer Advanced Certification in Board Design, Simulation & Workspace Management."
    }
  ],

  skillCategories: [
    {
      id: "silicon",
      title: "Microcontrollers & Mixed-Signal Silicon",
      code: "BLK-01 // SILICON",
      skills: [
        "Infineon PSoC™",
        "Renesas RA (Arm® Cortex-M)",
        "STM32 (Arm®)",
        "Renesas GreenPAK™ (Programmable Mixed-Signal ASIC)"
      ]
    },
    {
      id: "hardware-pcb",
      title: "Hardware & PCB Engineering",
      code: "BLK-02 // EDA & PCB",
      skills: [
        "Electronics Hardware Design",
        "PCB Design (Altium Designer)",
        "Schematic Capture",
        "MCU Pin Mapping",
        "Circuit Simulation",
        "Power Delivery Network (PDN) Analysis",
        "Gerber Extraction & Fab/Assembly Coordination",
        "Complete Board Bring-Up"
      ]
    },
    {
      id: "power",
      title: "Power Supply Architecture",
      code: "BLK-03 // POWER TREE",
      skills: [
        "Buck Switching Regulators",
        "Boost Switching Regulators",
        "ORing Circuits",
        "LDOs",
        "Load Switches"
      ]
    },
    {
      id: "firmware-bus",
      title: "Embedded Firmware & Interfaces",
      code: "BLK-04 // FW & BUS",
      skills: [
        "Embedded-C",
        "Embedded Firmware",
        "e² studio IDE",
        "STM32CubeIDE",
        "UART",
        "I2C",
        "Digilent PMOD™ (2A / 3A / 6A)",
        "Quick Connect Studio",
        "MS Visio System Architecture"
      ]
    }
  ],

  architectures: [
    {
      id: "psoc-enablement",
      diagramKey: "psoc",
      code: "ARCH-01 // INFINEON",
      companyContext: "Infineon Technologies — Technical Marketing",
      title: "Infineon PSoC™ System Enablement",
      subtitle: "Industrial, IoT & Consumer Customer Solutions",
      summary:
        "Technical marketing and application engineering workflow leveraging Infineon PSoC™ microcontrollers to accelerate customer prototyping and production system design.",
      scope: [
        "Translate Industrial, IoT, and Consumer application requirements into scalable PSoC™ MCU reference architectures.",
        "Showcase and promote PSoC™ compute, sensing, and peripheral integration to technical stakeholders.",
        "Support customer engineering teams from initial device selection through firmware bring-up for shorter design cycles."
      ],
      tools: ["Infineon PSoC™", "Embedded-C", "Industrial / IoT / Consumer", "System Architecture"],
      skills: [
        "Infineon PSoC™",
        "Embedded-C",
        "Embedded Firmware",
        "UART",
        "I2C"
      ]
    },
    {
      id: "winning-combo",
      diagramKey: "winning-combo",
      code: "ARCH-02 // RENESAS",
      companyContext: "Renesas Electronics — System & Solutions",
      title: "Renesas Monthly \"Winning Combo\" Architectures",
      subtitle: "Multi-IC Datasheet & MS Visio System Design",
      summary:
        "Monthly reference system architectures combining Renesas MCUs, sensors, power management, and mixed-signal GreenPAK™ ICs into cohesive solutions.",
      scope: [
        "Authored publication-grade system block diagrams in MS Visio uniting compute, power, sensing, and timing blocks.",
        "Validated cross-portfolio compatibility across Renesas RA MCUs, switching regulators, LDOs, load switches, and GreenPAK™ ASICs.",
        "Released standardized monthly Winning Combo (WC) solutions for global customer evaluation and adoption."
      ],
      tools: ["MS Visio", "Renesas RA", "GreenPAK™", "Buck / Boost / LDO", "Sensors"],
      skills: [
        "MS Visio System Architecture",
        "Renesas RA (Arm® Cortex-M)",
        "Renesas GreenPAK™ (Programmable Mixed-Signal ASIC)",
        "Buck Switching Regulators",
        "Boost Switching Regulators",
        "LDOs",
        "Load Switches",
        "ORing Circuits",
        "Electronics Hardware Design"
      ]
    },
    {
      id: "pmod-ecosystem",
      diagramKey: "pmod",
      code: "ARCH-03 // MODULAR I/O",
      companyContext: "Renesas Electronics — Quick Connect Studio",
      title: "Digilent PMOD™ Sensor Ecosystem",
      subtitle: "Type 2A, 3A & 6A Sensor Interface Standardization",
      summary:
        "Hardware adaptation and firmware bring-up bridging Renesas's sensor portfolio to Digilent PMOD™ Type 2A, 3A, and 6A plug-and-play standards.",
      scope: [
        "Adapted Renesas sensor ICs onto modular PMOD™ Type 2A (Expanded SPI), Type 3A (Expanded UART), and Type 6A (Dual I2C) boards.",
        "Designed schematics, PCB layouts, and pin assignments under Quick Connect Studio modular hardware guidelines.",
        "Verified sensor communication and driver bring-up on Arm® Cortex-M hosts (Renesas RA & STM32) in e² studio and STM32CubeIDE."
      ],
      tools: ["PMOD™ 2A / 3A / 6A", "Quick Connect Studio", "I2C / UART", "e² studio", "STM32CubeIDE"],
      skills: [
        "Digilent PMOD™ (2A / 3A / 6A)",
        "Quick Connect Studio",
        "UART",
        "I2C",
        "Renesas RA (Arm® Cortex-M)",
        "STM32 (Arm®)",
        "e² studio IDE",
        "STM32CubeIDE",
        "Embedded-C",
        "Embedded Firmware",
        "PCB Design (Altium Designer)",
        "Schematic Capture"
      ]
    },
    {
      id: "power-pdn-poc",
      diagramKey: "power-pdn",
      code: "ARCH-04 // HARDWARE & PDN",
      companyContext: "Renesas Electronics — Internal PoC & Altium EDA",
      title: "Power Architecture, PDN & GreenPAK™ PoC Boards",
      subtitle: "Power Tree Engineering to Fab & Board Bring-Up",
      summary:
        "Full-cycle PoC hardware engineering spanning switching power trees, GreenPAK™ mixed-signal ASICs, Altium PDN simulation, Gerber release, and lab bring-up.",
      scope: [
        "Engineered multi-rail power architectures featuring ORing protection, load switches, Buck/Boost switching regulators, and LDO post-regulation.",
        "Designed custom programmable mixed-signal ASIC logic in Renesas GreenPAK™ for sequencing, fault handling, and glue logic.",
        "Executed Altium Designer schematic capture, MCU pin mapping, circuit simulation, PDN analysis, Gerber export, vendor coordination, and bench bring-up."
      ],
      tools: ["Altium Designer", "PDN Analysis", "GreenPAK™", "Buck / Boost / ORing", "Bench Bring-Up"],
      skills: [
        "Electronics Hardware Design",
        "PCB Design (Altium Designer)",
        "Schematic Capture",
        "MCU Pin Mapping",
        "Circuit Simulation",
        "Power Delivery Network (PDN) Analysis",
        "Gerber Extraction & Fab/Assembly Coordination",
        "Complete Board Bring-Up",
        "Buck Switching Regulators",
        "Boost Switching Regulators",
        "ORing Circuits",
        "LDOs",
        "Load Switches",
        "Renesas GreenPAK™ (Programmable Mixed-Signal ASIC)",
        "STM32 (Arm®)",
        "STM32CubeIDE"
      ]
    }
  ],

  languages: [
    {
      name: "Marathi",
      proficiency: "Native or Bilingual Proficiency",
      level: 5,
      maxLevel: 5
    },
    {
      name: "English",
      proficiency: "Full Professional Proficiency",
      level: 4,
      maxLevel: 5
    },
    {
      name: "Hindi",
      proficiency: "Full Professional Proficiency",
      level: 4,
      maxLevel: 5
    },
    {
      name: "Japanese",
      proficiency: "Limited Working Proficiency",
      level: 2,
      maxLevel: 5
    }
  ],

  interests: [
    {
      name: "Embedded Hardware",
      relatedCategory: "Hardware & PCB"
    },
    {
      name: "Embedded Software",
      relatedCategory: "MCU & Firmware"
    },
    {
      name: "System Architecture & Design",
      relatedCategory: "Technical Marketing & SAE"
    },
    {
      name: "System Debugging",
      relatedCategory: "MCU & Firmware"
    },
    {
      name: "Power Supply Design",
      relatedCategory: "Power & Mixed-Signal"
    }
  ]
};
