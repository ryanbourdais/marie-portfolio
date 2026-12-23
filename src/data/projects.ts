interface TechnicalDrawing {
  url: string
  title: string
  measurements?: {
    width?: string
    height?: string
    scale?: string
  }
}

interface ProjectSection {
  title: string
  content: string
}

interface ImageGroup {
  layout: 'stack' | 'row' | 'gallery'  // stack = vertical, row = horizontal, gallery = photo collage
  images: {
    url: string
    alt: string
    caption: string
  }[]
}

interface Collaborator {
  name: string
  role: string
  url?: string
}

export interface Project {
  id: string
  title: string
  category: string
  footnote?: string  // Small print below the images
  overviewTitle?: string  // Replaces the "Project Overview" heading
  location?: string
  year?: string
  description: string
  sections?: ProjectSection[]
  services: string[]
  collaborators?: Collaborator[]
  coverImage?: { url: string; alt: string }  // Defaults to the first image
  imageGroups: ImageGroup[]
  technicalDrawings?: TechnicalDrawing[]
  pdf?: {
    url: string
    title: string
  }
}

export const projects: Record<string, Project> = {
  'joseph-st': {
    id: 'joseph-st',
    title: "Joseph Street",
    category: "Residential",
    location: "New Orleans, LA",
    year: "2024",
    description: "This project features a master suite conversion on the first floor, complemented by a new rear deck and pool. The design includes a front mudroom addition, an updated facade, and a spacious storage shed at the rear, all crafted to enhance both style and functionality.",
    services: [
      "Complete architectural drawings",
      "Building permit documentation",
      "3D visualization",
      "Construction documentation"
    ],
    imageGroups: [
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/joseph_st/renders/FOYER_EDITED_RENDER.png",
            alt: "Foyer Design",
            caption: "Elegant Foyer with Custom Trim"
          },
          {
            url: "/projects/joseph_st/renders/Kitchen_Rendered_Edited.png",
            alt: "Kitchen Design",
            caption: "Modern Kitchen Design"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/joseph_st/floor_plan_2.jpg",
            alt: "First Floor Plan",
            caption: "First Floor Plan"
          },
          {
            url: "/projects/joseph_st/floor_plan.jpg",
            alt: "Second Floor Plan",
            caption: "Second Floor Plan"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/joseph_st/elevation_1.jpg",
            alt: "Front Elevation",
            caption: "Front Elevation"
          },
          {
            url: "/projects/joseph_st/elevation_2.jpg",
            alt: "Back Elevation",
            caption: "Back Elevation"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/joseph_st/elevation_3.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          },
          {
            url: "/projects/joseph_st/elevation_4.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          }
        ]
      }
    ],
    pdf: {
      url: "/projects/joseph_st/joseph_st.pdf",
      title: "Joseph Street Project Documentation"
    }
  },
  'cuddihy-st': {
    id: 'cuddihy-st',
    title: "Cuddihy Street",
    category: "Residential",
    location: "Metairie, LA",
    year: "2024",
    description: "This project features a stunning glass box addition over an existing roof, creating a master suite with a luxurious bathroom and expansive closet. The design includes a new laundry room, seamlessly integrated to improve the home's overall utility. The glass box serves as a focal point, offering breathtaking views of the site's beautiful garden.",
    services: [
      "Renovation planning",
      "Interior design",
      "3D visualization",
      "Construction documentation"
    ],
    imageGroups: [
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/cuddihy_st/renders/hero.jpg",
            alt: "Outdoor Renovation",
            caption: "Outdoor render"
          },
          {
            url: "/projects/cuddihy_st/renders/2024.35_315_Cuddihy_Metairie_LA._Home_Renovation__02_.png",
            alt: "Bathroom Renovation",
            caption: "Master Bathroom Design"
          },
          {
            url: "/projects/cuddihy_st/renders/Sink_Area_.png",
            alt: "Sink Area",
            caption: "Custom Sink Area Design"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/cuddihy_st/floor_plan_new.jpg",
            alt: "First Floor Plan",
            caption: "First Floor Layout"
          },
          {
            url: "/projects/cuddihy_st/floor_plan_new_2.jpg",
            alt: "Second Floor Plan",
            caption: "Second Floor Layout"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/cuddihy_st/elevation_1.jpg",
            alt: "Front and Rear Elevations",
            caption: "Front and Rear Elevations"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/cuddihy_st/elevation_2.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          },
          {
            url: "/projects/cuddihy_st/elevation_3.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          }
        ]
      }
    ],
    pdf: {
      url: "/projects/cuddihy_st/cuddihy_st.pdf",
      title: "Cuddihy Street Renovation Documentation"
    },
    collaborators: [
      {
        name: "Marie French",
        role: "Architectural Intern"
      },
      {
        name: "Charles Neyrey",
        role: "Architect"
      },
      {
        name: "Michael Delgiudice",
        role: "Architect"
      }
    ]
  },
  'calhoun-st': {
    id: 'calhoun-st',
    title: "Calhoun Street",
    category: "High-Density Residential",
    location: "New Orleans, LA",
    year: "2024",
    description: "This elegant renovation transformed a double home into a spacious single residence with 8 bedrooms, ideal for student living near Yulman Stadium. The project features a modern kitchen with Spanish design elements, luxurious bathrooms, and a cozy common room with porch access. A thoughtful 5-foot rear addition enhances the living space, providing ample room for comfort and style.",
    services: [
      "Architectural design",
      "Space planning",
      "3D visualization",
      "Construction documentation"
    ],
    imageGroups: [
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/calhoun_st/renders/EDITED_RENDERS/LIVING_ROOM_RENDER .jpg",
            alt: "Living Room",
            caption: "Spacious Living Area"
          },
          {
            url: "/projects/calhoun_st/renders/EDITED_RENDERS/KITCHEN_RENDER.jpg",
            alt: "Kitchen Design",
            caption: "Contemporary Kitchen"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/calhoun_st/floor_plan_new.jpg",
            alt: "First Floor Plan",
            caption: "First Floor Layout"
          },
          {
            url: "/projects/calhoun_st/floor_plan_new_2.jpg",
            alt: "Second Floor Plan",
            caption: "Second Floor Layout"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/calhoun_st/elevation_3.jpg",
            alt: "Front and Rear Elevations",
            caption: "Front and Rear Elevations"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/calhoun_st/elevation_1.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          },
          {
            url: "/projects/calhoun_st/elevation_2.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          }
        ]
      }
    ],
    pdf: {
      url: "/projects/calhoun_st/calhoun_st.pdf",
      title: "Calhoun Street Project Documentation"
    }
  },
  'hillary-st': {
    id: 'hillary-st',
    title: "Hillary Street",
    category: "Residential",
    location: "New Orleans, LA",
    year: "2024",
    description: "This project transformed a duplex into a spacious single-family home, featuring a large master bedroom and guest room on the first floor, with an open-concept living area enhanced by a small addition. The second floor includes a new office space, a master bedroom with a walk-in closet, and two large bedrooms connected by a Jack and Jill bathroom.",
    services: [
      "Architectural design",
      "Interior planning",
      "3D visualization",
      "Construction documentation"
    ],
    imageGroups: [
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/hillary_st/renders/renders_one_kitchen.jpeg",
            alt: "Kitchen Design",
            caption: "Modern Kitchen Design"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/hillary_st/floor_plan_new.jpg",
            alt: "First Floor Plan",
            caption: "First Floor Layout"
          },
          {
            url: "/projects/hillary_st/floor_plan_new_2.jpg",
            alt: "Second Floor Plan",
            caption: "Second Floor Layout"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/hillary_st/elevation_3.jpg",
            alt: "Front and Rear Elevations",
            caption: "Front and Rear Elevations"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/hillary_st/elevation_1.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          },
          {
            url: "/projects/hillary_st/elevation_2.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          }
        ]
      }
    ],
    pdf: {
      url: "/projects/hillary_st/Hillary_st.pdf",
      title: "Hillary Street Project Documentation"
    }
  },
  'burdette-st': {
    id: 'burdette-st',
    title: "Burdette Street",
    category: "Commercial",
    location: "New Orleans, LA",
    year: "2024",
    description: "This innovative community center utilizes prefabricated structures tailored to city standards, fostering neighborhood engagement. The site features vibrant community gardens and a spacious circulation deck adorned with three majestic trees. Designed for versatility, it serves as a hub for local activities and gatherings.",
    services: [
      "Architectural design",
      "Interior planning",
      "Construction documentation",
      "Permit documentation"
    ],
    imageGroups: [
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/burdette_st/renders/render_one_.jpeg",
            alt: "Exterior Render",
            caption: "Modern Exterior Design"
          },
          {
            url: "/projects/burdette_st/renders/render_two_burdette.jpeg",
            alt: "Exterior Render",
            caption: "Modern Interior Design"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/burdette_st/floor_plan_new.jpg",
            alt: "Floor Plan",
            caption: "Detailed Floor Plan"
          },
          {
            url: "/projects/burdette_st/site_plan.jpg",
            alt: "Site Plan",
            caption: "Site Plan"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/burdette_st/elevation_1.jpg",
            alt: "Front Elevations",
            caption: "Front Elevations"
          },
          {
            url: "/projects/burdette_st/elevation_2.jpg",
            alt: "Front Elevations",
            caption: "Front Elevations"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/burdette_st/elevation_3.jpg",
            alt: "Front Elevations",
            caption: "Front Elevations"
          },
          {
            url: "/projects/burdette_st/elevation_4.jpg",
            alt: "Street Elevation",
            caption: "Street Elevation"
          },
          {
            url: "/projects/burdette_st/elevation_5.jpg",
            alt: "Street Elevation",
            caption: "Street Elevation"
          }
        ]
      }
    ],
    pdf: {
      url: "/projects/burdette_st/burdette_st.pdf",
      title: "Burdette Street Project Documentation"
    }
  },
  // 'school-projects': {
  //   id: 'school-projects',
  //   title: "School Projects",
  //   category: "Student Work",
  //   location: "Baton Rouge, LA",
  //   year: "2018 - 2023",
  //   description: `
  //     A collection of LSU architectural projects showcasing skills learned in the classroom.
  //   `,
  //   sections: [
  //     {
  //       title: "Project Goals",
  //       content: "To demonstrate proficiency in architectural drafting and design principles..."
  //     },
  //     {
  //       title: "Learning Outcomes",
  //       content: "Successfully implemented various drafting techniques and software tools..."
  //     }
  //   ],
  //   services: [
  //     "Complete architectural drawings",
  //     "Building permit documentation",
  //     "3D visualization",
  //     "Construction documentation"
  //   ],
  //   imageGroups: [
  //     {
  //       layout: 'stack',
  //       images: [
  //         {
  //           url: "/images/school-projects/facade.jpg",
  //           alt: "Modern Family Home Exterior",
  //           caption: "Front elevation showing modern architectural elements"
  //         }
  //       ]
  //     },
  //     {
  //       layout: 'stack',
  //       images: [
  //         {
  //           url: "/images/school-projects/1.jpg",
  //           alt: "Living Room Design",
  //           caption: "Open concept living space"
  //         },
  //         {
  //           url: "/images/school-projects/2.jpg",
  //           alt: "Kitchen Layout",
  //           caption: "Modern kitchen design"
  //         },
  //         {
  //           url: "/images/school-projects/3.jpg",
  //           alt: "Dining Area",
  //           caption: "Connected dining space"
  //         }
  //       ]
  //     }
  //   ],
  //   technicalDrawings: [
  //     {
  //       url: "/images/school-projects/birdy-bitch.jpg",
  //       title: "Foundation Plan"
  //     }
  //   ]
  // },
  'aspen-st': {
    id: 'aspen-st',
    title: "Aspen Street",
    category: "Residential",
    location: "New Orleans, LA",
    year: "2025",
    description: "A comprehensive residential renovation project featuring modern design elements while maintaining the home's classic character.",
    collaborators: [
      {
        name: "Marie French",
        role: "Architectural Intern"
      },
      {
        name: "John Grey",
        role: "Project Manager and Architect"
      },
      {
        name: "Charles Neyrey",
        role: "Architect"
      }
    ],
    services: [
      "Complete architectural drawings",
      "Building permit documentation",
      "3D visualization",
      "Construction documentation"
    ],
    imageGroups: [
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/aspen_st/renders/living_room.jpg",
            alt: "Living Room Design",
            caption: "Open Concept Living Space"
          },
          {
            url: "/projects/aspen_st/renders/kitchen.jpg",
            alt: "Kitchen Design",
            caption: "Modern Kitchen Design"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/aspen_st/floor_plan_new.jpg",
            alt: "First Floor Plan",
            caption: "First Floor Layout"
          },
          {
            url: "/projects/aspen_st/floor_plan_new_2.jpg",
            alt: "Second Floor Plan",
            caption: "Second Floor Layout"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/aspen_st/elevation_3.jpg",
            alt: "Front Elevation",
            caption: "Front Elevation"
          },
          {
            url: "/projects/aspen_st/elevation_4.jpg",
            alt: "Rear Elevation",
            caption: "Rear Elevation"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/aspen_st/elevation_1.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          },
          {
            url: "/projects/aspen_st/elevation_2.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          }
        ]
      }
    ],
    pdf: {
      url: "/projects/aspen_st/Aspen_st.pdf",
      title: "Aspen Street Project Documentation"
    }
  },
  'burgundy-st': {
    id: 'burgundy-st',
    title: "Burgundy Street",
    category: "Residential",
    location: "New Orleans, LA",
    year: "2024",
    description: "This unique property features a compact new construction home on a small lot, designed with an open shotgun concept for the living and kitchen areas. It includes two bedrooms and boasts a distinctive front and rear decking system. The renovation blends traditional New Orleans architecture with modern amenities.",
    services: [
      "Complete architectural drawings",
      "Building permit documentation",
      "3D visualization",
      "Construction documentation"
    ],
    imageGroups: [
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/burgundy_st/renders/RENDER_EXTERIOR.jpeg",
            alt: "Exterior Render",
            caption: "Modern Exterior Design"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/burgundy_st/floor_plan_new.jpg",
            alt: "Floor Plan",
            caption: "Detailed Floor Plan"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/burgundy_st/elevation_1.jpg",
            alt: "Front and Rear Elevations",
            caption: "Front and Rear Elevations"
          }
        ]
      },
      {
        layout: 'stack',
        images: [
          {
            url: "/projects/burgundy_st/elevation_2.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          },
          {
            url: "/projects/burgundy_st/elevation_3.jpg",
            alt: "Side Elevation",
            caption: "Side Elevation"
          }
        ]
      }
    ],
    pdf: {
      url: "/projects/burgundy_st/burgundy_st.pdf",
      title: "Burgundy Street Project Documentation"
    },
    collaborators: [
      {
        name: "Marie French",
        role: "Architectural Intern"
      },
      {
        name: "Mandita Malhotra",
        role: "Architectural Intern"
      },
      {
        name: "James Vo",
        role: "Architectural Intern"
      },
      {
        name: "Charles Neyrey",
        role: "Architect"
      }

    ]
  },
  'productions-gallery': {
    id: 'productions-gallery',
    title: "Productions Gallery",
    category: "Productions",
    overviewTitle: "Scenic design work with See Hear Productions",
    footnote: "All photos are sourced from publicly available photos taken by event photographers at events put together by See Hear Productions and Curated Events. Photos © their respective photographers.",
    description: "As a scenic designer, I turn clients' ideas and concepts into set pieces that can be built on a tight timeline. Some are concepted, designed, and produced in under two days. Many projects begin with an AI-generated image, which I reimagine in 3D to fit the constraints of the event space. I program the CNC machine that cuts every piece, and draw assembly instructions for each one, including those put together on site. My tools for this work are Aspire, Vectorworks, and Visio.",
    services: [],
    coverImage: {
      url: "/projects/productions_gallery/15.jpg",
      alt: "Floral canopy with a leaf-patterned valance and white lanterns"
    },
    imageGroups: [
      {
        layout: 'gallery',
        // Every five images form a collage block: large, tall, short, short, tall.
        // Any left over share an even row at the end
        images: [
          {
            url: "/projects/productions_gallery/3.jpg",
            alt: "Dinner tables beside a stage with a city skyline backdrop",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/1.jpg",
            alt: "Walnut Room entrance with fluted columns, sconces and navy drapery",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/2.jpg",
            alt: "Dancers in gold costumes performing a kick line on stage",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/5.jpg",
            alt: "Sage green bar with arched shelving and floral arrangements",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/4.jpg",
            alt: "Backlit sculptural wood wall panels above candlelit dining tables",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/8.jpg",
            alt: "Concert stage in red light with a neon bottle outline and Jack Daniel's signage",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/10.jpg",
            alt: "Live band on a coral stage beneath an oversized lantern and string lights",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/6.jpg",
            alt: "Reception lounge with hanging ribbons, greenery and a sage green bar",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/9.jpg",
            alt: "Concert stage in white light with a neon bottle outline and Jack Daniel's signage",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/31.webp",
            alt: "Clear-roof event pavilion exterior with a flower-framed entrance",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/13.jpg",
            alt: "Draped tent with a suspended floral installation and tiered cake",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/11.jpg",
            alt: "Blue and white floral table setting with a cobalt shelving display",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/12.jpg",
            alt: "Concert hall reception with chandeliers and a blue and white patterned dance floor",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/14.jpg",
            alt: "Green draped tent ceiling above long reception tables",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/15.jpg",
            alt: "Floral canopy with a leaf-patterned valance and white lanterns",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/17.jpg",
            alt: "Stage with a speaker wall and illuminated JAX booth",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/19.jpg",
            alt: "Building exterior at dusk with an illuminated JAX sign",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/18.jpg",
            alt: "Brick entrance with illuminated steps, lanterns and a neon sign",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/16.jpg",
            alt: "Close-up of a metallic wall fitted with speaker cones",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/20.jpg",
            alt: "Singer performing on a stage with a draped, gold-trimmed arch",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/23.jpg",
            alt: "Long dining tables with colorful florals in front of a lodge-style bar",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/25.jpg",
            alt: "Teal fluted bar with an arched shelf and red florals",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/21.jpg",
            alt: "Monogrammed stage with gold trim beside a crystal chandelier",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/22.jpg",
            alt: "Crystal chandelier above a monogrammed stage and patterned dance floor",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/24.jpg",
            alt: "Tall yellow floral arrangement above a bar",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/30.jpg",
            alt: "Circular white bar with a large floral centerpiece in a concert hall",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/28.jpg",
            alt: "Orange bar with a stacked firewood front and marquee-light horseshoe",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/26.jpg",
            alt: "Evening lounge with green velvet sofas and a teal arched bar",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/27.jpg",
            alt: "Clear-top tent lounge with burgundy scalloped arches and green drapery",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/29.jpg",
            alt: "Burgundy scalloped food station with green drapery and floral wallpaper",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/32.webp",
            alt: "Flower-shaped glass chandeliers above long pink and white reception tables",
            caption: ""
          },
          {
            url: "/projects/productions_gallery/33.webp",
            alt: "Reception tables leading to a stage with a gray scenic backdrop and botanical oval panels",
            caption: ""
          }
        ]
      }
    ]
  }
}

export const getProject = (slug: string): Project | undefined => {
  return projects[slug]
}

export const getAllProjects = (): Project[] => {
  return Object.values(projects);
}

export const getCoverImage = (project: Pick<Project, 'coverImage' | 'imageGroups'>) =>
  project.coverImage ?? project.imageGroups[0]?.images[0]

// Projects without a year always sort last
export const sortProjectsByYear = (list: Project[], order: 'newest' | 'oldest'): Project[] =>
  [...list].sort((a, b) => {
    if (!a.year || !b.year) return Number(!a.year) - Number(!b.year)
    const diff = parseInt(a.year) - parseInt(b.year)
    return order === 'newest' ? -diff : diff
  })
