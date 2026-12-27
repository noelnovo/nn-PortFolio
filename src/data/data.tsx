import GithubIcon from '../components/Icon/GithubIcon';
import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import cliphistoryImage from '../images/portfolio/cliphistory.jpg';
import gcorboudImage from '../images/portfolio/gcorboud.jpg';
import plusboardImage from '../images/portfolio/plusboard.jpg';
import profilepic from '../images/portfolio/profile.jpg';
import {About, ContactSection, ContactType, Hero, HomepageMeta, PortfolioItem, Social, TimelineItem} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Noel Novo, software developer in Barcelona',
  description:
    'Noel Novo is a software developer in Barcelona working on healthcare platforms, with an interest in DevOps, automation and cybersecurity.',
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Stats: 'stats',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  name: `Noel Novo`,
  description: (
    <>
      <p>
        Software developer in Barcelona. At ERNI Consulting I connect laboratory and hospital instruments to the
        software that uses their data.
      </p>
      <p>Outside work I build and run my own projects, from code to production.</p>
    </>
  ),
  actions: [
    {
      href: '/resume.pdf',
      target: '_blank',
      rel: 'noopener noreferrer',
      text: 'Resume',
      primary: true,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `At ERNI Consulting, I develop a configurable platform that connects laboratory and hospital instruments across the pharmaceutical and healthcare sectors, collecting and processing their data through standards such as HL7, ASTM, and POCT1-A.\n\nBeyond software development, my responsibilities span the platform's delivery and operation, including high-availability deployments, quality assurance through automated testing, security controls, and regulatory compliance.`,
  aboutItems: [
    {label: 'Location', text: 'Barcelona, Spain'},
    {label: 'Age', text: '22'},
    {label: 'Nationality', text: 'Spanish'},
    {label: 'Interests', text: 'Lifelong learning, challenges, sports'},
    {label: 'Driving licence', text: 'Yes'},
  ],
};

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'cliphistory',
    description:
      'Clipboard history for Linux, with text and images. Press a shortcut, type a few letters and paste what you copied earlier.',
    tech: 'Rust, SQLite, Wayland, X11',
    image: {src: cliphistoryImage, alt: 'cliphistory website: You copied it this morning. Paste it now.'},
    links: [
      {text: 'Website', label: 'cliphistory website', href: 'https://cliphistory.noelnovo.dev'},
      {text: 'Code', label: 'cliphistory code', href: 'https://github.com/noelnovo/cliphistory'},
    ],
  },
  {
    title: 'Plusboard',
    description:
      'One clipboard for Windows, Linux and Android. Copy on one device and paste on another, over your LAN.',
    tech: 'Go, Kotlin',
    image: {src: plusboardImage, alt: 'Plusboard website: copy on one device, paste on another'},
    links: [
      {text: 'Website', label: 'Plusboard website', href: 'https://plusboard.noelnovo.dev'},
      {text: 'Server code', label: 'Plusboard server code', href: 'https://github.com/noelnovo/plusboard_server'},
      {text: 'Android code', label: 'Plusboard Android code', href: 'https://github.com/noelnovo/plusboard_android'},
    ],
  },
  {
    title: 'Gcorboud',
    description: 'Website of the artist Gisèle Corboud, with a publishing pipeline driven by WhatsApp messages.',
    tech: 'Hugo, Harbor, Argo CD, Vault',
    image: {src: gcorboudImage, alt: 'Home page of gcorboud.com with a portrait of Gisèle Corboud'},
    links: [
      {text: 'Website', label: 'Gcorboud website', href: 'https://gcorboud.com'},
      {text: 'Code', label: 'Gcorboud code', href: 'https://github.com/noelnovo/gcorboud'},
    ],
  },
  {
    title: 'Wallet Tracker',
    description: 'An API with its own Android client. Every change is tested, scanned and deployed to Kubernetes.',
    tech: 'Rust, GitLab CI, SonarQube, Dependency-Track, Argo CD',
    links: [
      {
        text: 'Code',
        label: 'Wallet Tracker code',
        href: 'https://github.com/noelnovo/WalletTrackerBackend',
      },
    ],
  },
  {
    title: 'Friends Network',
    description: 'Full stack chat application with clean architecture.',
    tech: '.NET',
    links: [{text: 'Code', label: 'Friends Network code', href: 'https://github.com/noelnovo/FriendsNetwork'}],
  },
  {
    title: 'This website',
    description: 'The page you are reading.',
    tech: 'Next.js, TypeScript',
    links: [{text: 'Code', label: 'Code of this website', href: 'https://github.com/noelnovo/nn-PortFolio'}],
  },
  {
    title: 'Spotify account checker',
    description: "Console application that checks if credentials are valid. Don't judge me, it's just for education.",
    tech: 'Python',
    links: [
      {
        text: 'Code',
        label: 'Spotify account checker code',
        href: 'https://github.com/noelnovo/SpotifyAccountChecker',
      },
    ],
  },
];

/**
 * Resume section. Entries use the shared TimelineItem data format.
 */
export const education: TimelineItem[] = [
  {
    date: 'September 2024',
    location: 'IES Carles Vallbona',
    title: 'Cybersecurity Course',
    content: (
      <ul>
        <li>
          <strong>Cybersecurity Incidents:</strong> Understand the various types of cybersecurity incidents, their
          impact, and how to effectively respond to them.
        </li>
        <li>
          <strong>Network and System Hardening:</strong> Learn techniques to strengthen networks and systems against
          potential cyber threats, focusing on proactive security measures.
        </li>
        <li>
          <strong>Secure Production Deployment:</strong> Study best practices for securely deploying applications and
          systems into production environments to minimize vulnerabilities.
        </li>
        <li>
          <strong>Digital Forensics:</strong> Gain skills in forensic analysis of cyber incidents, including evidence
          collection, analysis, and reporting.
        </li>
        <li>
          <strong>Ethical Hacking:</strong> Explore ethical hacking techniques to identify vulnerabilities in systems
          and networks, while adhering to legal and ethical standards.
        </li>
        <li>
          <strong>Cybersecurity Regulations:</strong> Familiarize yourself with the legal and regulatory frameworks
          governing cybersecurity, ensuring compliance and best practices.
        </li>
        <li>
          <strong>Workplace Training:</strong> Participate in practical training in professional environments to apply
          learned skills and gain real-world experience in cybersecurity.
        </li>
      </ul>
    ),
  },
  {
    date: 'September 2022',
    location: 'IES Carles Vallbona',
    title: 'Multiplatform Applications Development',
    content: (
      <ul>
        <li>
          <strong>IT Systems:</strong> Learn to install, configure, and manage computer systems, focusing on network
          resource management and the deployment of specific software.
        </li>
        <li>
          <strong>Databases:</strong> Gain deep knowledge of databases, including SQL languages for data manipulation
          (DML), definition (DDL), control (DCL), and procedural extensions. Also covers object-relational databases.
        </li>
        <li>
          <strong>Programming:</strong> Study structured programming, modular design, file management, and
          object-oriented programming (OOP), including class libraries and database persistence.
        </li>
        <li>
          <strong>Markup Languages and Information Management:</strong> Understand XML programming and its applications
          in business information management systems.
        </li>
        <li>
          <strong>Development Environments:</strong> Learn software development and optimization techniques, along with
          an introduction to object-oriented design.
        </li>
        <li>
          <strong>Data Access:</strong> Study data persistence using files, relational databases, and XML-based
          databases, and work with data access components.
        </li>
        <li>
          <strong>User Interface Development:</strong> Focus on designing and implementing user interfaces, and learn to
          package and distribute applications.
        </li>
        <li>
          <strong>Multimedia Programming and Mobile Devices:</strong> Develop applications for mobile devices,
          multimedia programming, and game development for mobile platforms.
        </li>
        <li>
          <strong>Service and Process Programming:</strong> Learn about security, cryptography, multi-threading, and
          socket programming to create network services.
        </li>
        <li>
          <strong>Enterprise Management Systems:</strong> Implement and manage ERP and CRM systems to optimize business
          processes.
        </li>
        <li>
          <strong>Workplace Training and Labor Market Preparation:</strong> Gain skills for job searching, labor law
          understanding, and workplace safety, as well as training in entrepreneurship.
        </li>
        <li>
          <strong>Multi-platform Application Development Project:</strong> Develop a full project focused on
          multi-platform application development, integrating the acquired knowledge.
        </li>
      </ul>
    ),
  },
  {
    date: 'September 2020',
    location: 'IES Carles Vallbona',
    title: 'Computer Systems and Networks',
    content: (
      <ul>
        <li>
          <strong>Assembly and Maintenance of Equipment:</strong> Learn the principles of electricity for computers,
          hardware components, and how to assemble and maintain computer systems. This includes installing and
          configuring software.
        </li>
        <li>
          <strong>Single-user Operating Systems:</strong> Understand the basics of proprietary and open-source operating
          systems, including installation, configuration, and management on single-user machines.
        </li>
        <li>
          <strong>Office Applications:</strong> Gain proficiency in office tools such as word processing, spreadsheets,
          databases, email management, and presentations to improve productivity in business environments.
        </li>
        <li>
          <strong>Network Operating Systems:</strong> Learn to configure proprietary and open-source network operating
          systems, focusing on resource sharing, security, and system integration.
        </li>
        <li>
          <strong>Local Networks:</strong> Acquire skills in setting up and managing local area networks (LANs),
          including configuring switches and routers, and troubleshooting network issues.
        </li>
        <li>
          <strong>Computer Security:</strong> Study both passive and active security techniques, such as firewalls,
          backups, data protection laws, and network monitoring to secure IT systems.
        </li>
        <li>
          <strong>Network Services:</strong> Learn to configure essential network services like DNS, DHCP, web servers,
          email, file transfers, and remote access in professional network environments.
        </li>
        <li>
          <strong>Web Applications:</strong> Understand the basics of web development, including HTML, CSS, content
          management systems, and file management tools.
        </li>
        <li>
          <strong>Labor Market Training:</strong> Receive guidance on job searching, preparing for interviews, and
          understanding labor laws to facilitate the transition into the workforce.
        </li>
      </ul>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'June 2025 - Present',
    location: 'ERNI Consulting',
    title: 'Software Developer',
    content: (
      <ul className="list-disc space-y-1 pl-5 text-left">
        <li>
          Develop a configurable platform that collects and processes data from laboratory and hospital instruments.
        </li>
        <li>
          Build C# and XSLT device drivers using HL7, ASTM, and POCT1-A standards; maintain automated tests and CI/CD
          pipelines.
        </li>
        <li>Maintain cross-platform builds and deployment workflows for healthcare software.</li>
      </ul>
    ),
  },
  {
    date: 'April 2023 - June 2025',
    location: 'Apen Soluciones Informáticas',
    title: 'Software Developer',
    content: (
      <ul className="list-disc space-y-1 pl-5 text-left">
        <li>
          Built .NET MVC features for A3ERP workflows, including customer, supply chain, project, and sales management.
        </li>
        <li>Integrated ERP systems and added functionality using APIs, including OpenAI.</li>
        <li>Synchronized SQL Server databases and maintained stored procedures and functions.</li>
      </ul>
    ),
  },
  {
    date: 'October 2021 - June 2022',
    location: 'Escola PIA',
    title: 'IT Assistant (Internship)',
    content: (
      <ul className="list-disc space-y-1 pl-5 text-left">
        <li>Managed network configuration across the school.</li>
        <li>Kept computers and software current.</li>
        <li>Provided IT support to employees.</li>
      </ul>
    ),
  },
];

/**
 * Contact section
 */

export const contact: ContactSection = {
  headerText: 'Get in touch',
  items: [
    {
      type: ContactType.Email,
      text: 'novocorboudnoel@gmail.com',
      href: 'mailto:novocorboudnoel@gmail.com',
    },
    {
      type: ContactType.Location,
      text: 'Barcelona, Spain',
      href: 'https://maps.app.goo.gl/epaTqQZ1zGtHCjJB9',
    },
    {
      type: ContactType.Instagram,
      text: '@noel_novo',
      href: 'https://www.instagram.com/noel_novo/',
    },
    {
      type: ContactType.Github,
      text: 'noelnovo',
      href: 'https://github.com/noelnovo',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'Github', Icon: GithubIcon, href: 'https://github.com/noelnovo'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/noel-novo-corboud-86924a269/'},
  {label: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/noel_novo/'},
];
