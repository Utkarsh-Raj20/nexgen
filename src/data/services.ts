export interface SubService {
  title: string;
  description: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  longDescription: string;
  subServices?: SubService[];
}

export const services: Service[] = [
  {
    id: 'mechanical',
    title: 'Mechanical Engg. Services',
    description: 'Specialized mechanical engineering and design services.',
    image: 'images/mech.jpg',
    longDescription: 'Our mechanical engineering services offer comprehensive design, simulation, and analysis to help bring your innovative ideas to life. We utilize advanced CAD tools and industry best practices.',
    subServices: [
      {
        title: '3D Printing',
        description: 'Unlock the future of manufacturing with our cutting-edge 3D printing service. Transform your ideas into reality with precision and efficiency. Our state-of-the-art technology ensures high-quality prints for prototypes, custom designs, and production parts.',
        image: 'images/s_services/Types-of-3D-printers-scaled.jpg'
      },
      {
        title: '3D Scanning',
        description: 'Revolutionize your business with our cutting-edge 3D scanning service. Capture intricate details and dimensions with unparalleled precision, ensuring a seamless transition from physical objects to digital models.',
        image: 'images/s_services/3dscanning.png'
      },
      {
        title: 'Drawing Creation',
        description: 'Transform your ideas into reality with our expert 3D and 2D drawing services. Our skilled designers bring depth and precision to every project, ensuring a lifelike representation of your vision.',
        image: 'images/s_services/drawingcreation.png'
      },
      {
        title: 'Inspection Reports',
        description: 'Our Inspection Report Service ensures a thorough examination of your property or equipment, delivering detailed insights to aid informed decision-making. Our experienced inspectors meticulously assess each component.',
        image: 'images/s_services/inspectionreport.png'
      },
      {
        title: 'Mold/Tool Die',
        description: 'Precision is paramount in our mold/tool die services, where expertise meets innovation. Our skilled professionals meticulously craft custom molds and tool dies, ensuring accuracy and durability.',
        image: 'images/s_services/mold.png'
      },
      {
        title: 'Part & Assembly Molding',
        description: 'Experience seamless part and assembly molding with our expert services. Our skilled team ensures precision in every detail, from individual components to the final assembly.',
        image: 'images/s_services/partassembly.png'
      },
      {
        title: 'Simulation Testing',
        description: 'Revolutionize your product development with our cutting-edge simulation testing service. Unleash the power of realistic virtual environments to identify and address potential issues before they impact your final product.',
        image: 'images/s_services/simulation.jpeg'
      }
    ]
  },
  {
    id: 'civil',
    title: 'Civil Engg. Services',
    description: 'Expert civil engineering, rendering, and structural prototyping.',
    image: 'images/civil.jpg',
    longDescription: 'We provide top-notch civil engineering services including architectural modeling, site planning, and detailed structural designs.',
    subServices: [
      {
        title: '2D Drafting',
        description: 'Experience precision and excellence with our 2D drafting services. Our skilled draftsmen meticulously translate your ideas into detailed and accurate 2D drawings.',
        image: 'images/s_services/2ddrafting.png'
      },
      {
        title: 'Architectural Drawing',
        description: 'Elevate your vision with our premier architectural drawing services. Our skilled team of architects transforms concepts into precise and detailed drawings, ensuring accuracy and clarity in every line.',
        image: 'images/s_services/Adrawing.png'
      },
      {
        title: 'Construction Drawing',
        description: 'Transform your vision into reality with our expert Construction Drawing Service. Our team of skilled draftsmen and architects is dedicated to delivering precise and detailed construction drawings.',
        image: 'images/s_services/Cdrawing.png'
      },
      {
        title: 'Interior Design',
        description: 'Transform your space into a haven of style and comfort with our bespoke interior design service. Our talented team of designers will curate a personalized plan tailored to your taste, combining functionality with aesthetic appeal.',
        image: 'images/s_services/interior.png'
      },
      {
        title: 'CAD Drafting',
        description: 'Transform your vision into reality with our Interior CAD Drafting service. Our skilled draftsmen create precise and detailed drawings, bringing your design ideas to life.',
        image: 'images/s_services/caddrafting.png'
      },
      {
        title: '3D Rendering',
        description: 'Transform your ideas into stunning visual realities with our top-notch 3D rendering services. Our skilled team employs cutting-edge technology to bring your designs to life, ensuring photorealistic images.',
        image: 'images/s_services/rendering.png'
      },
      {
        title: '3D Modeling',
        description: 'Transform your visions into stunning reality with our expert 3D modeling services. Our skilled team brings precision and creativity to every project, ensuring lifelike representations.',
        image: 'images/s_services/3dmodeling.png'
      }
    ]
  },
  {
    id: 'trainings',
    title: 'Trainings',
    description: 'Professional CAD design and 3D printing trainings.',
    image: 'images/training_new.png',
    longDescription: 'Our training programs are designed to empower students and professionals with hands-on experience in 3D modeling, rendering, and additive manufacturing.',
    subServices: [
      {
        title: '3D Printing',
        description: 'Unlock the world of possibilities with our 3D Printing Training program. Dive into hands-on sessions, mastering the art of designing and printing in three dimensions.',
        image: 'images/s_services/3dprint.png'
      },
      {
        title: '2D CAD Drawing',
        description: 'Embark on a journey into the world of 2D CAD with our comprehensive training program. Learn the fundamentals of drafting and design, mastering essential tools and techniques.',
        image: 'images/s_services/caddrawing.png'
      },
      {
        title: '3D CAD Training',
        description: 'Unlock your creativity with our 3D CAD training! Dive into the world of computer-aided design and master industry-leading software. From basic concepts to advanced techniques.',
        image: 'images/s_services/3dcad.png'
      },
      {
        title: 'CNC 2D Programming',
        description: 'Embark on a transformative journey into the world of CNC 2D Programming with our comprehensive training. Master the intricacies of code generation, toolpath creation, and precision machining techniques.',
        image: 'images/s_services/cnc.png'
      },
      {
        title: 'VMC 2D/3D Programming',
        description: 'Unlock the potential of Virtual Machine Control (VMC) with our comprehensive 2D/3D Programming training. Master the intricacies of coding for virtual environments.',
        image: 'images/s_services/vmc.png'
      },
      {
        title: 'Simulations',
        description: 'Simulation training offers a dynamic and immersive learning experience, replicating real-world scenarios to enhance practical skills. Participants engage in lifelike simulations.',
        image: 'images/s_services/simulation.png'
      }
    ]
  }
];
