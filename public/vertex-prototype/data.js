// Mock Data Store for Vertex FLOWOPS
export const initialData = {
  currentUser: {
    id: "user-1",
    name: "Alex Morgan",
    role: "Project Owner",
    email: "owner@vertex.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    department: "Executive Production",
    status: "Available",
    utilization: 84
  },
  teamMembers: [
    {
      id: "user-1",
      name: "Alex Morgan",
      role: "Project Owner",
      title: "Executive Producer",
      email: "owner@vertex.com",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      status: "Available",
      currentProject: "Project Aurora",
      utilization: 84,
      location: "Australia",
      skills: ["Resource Planning", "Executive Review", "Client Liaison", "Budgeting"]
    },
    {
      id: "user-2",
      name: "Rahul Kumar",
      role: "Production Member",
      title: "Lead Motion Designer",
      email: "member@vertex.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      status: "Available",
      currentProject: "Project Aurora",
      utilization: 72,
      location: "Chennai Studio",
      skills: ["After Effects", "Cinema 4D", "3D Motion", "Styleframing"]
    },
    {
      id: "user-3",
      name: "Priya Sharma",
      role: "Production Member",
      title: "Senior Video Editor",
      email: "priya@vertex.com",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      status: "In Production",
      currentProject: "Project Aurora",
      utilization: 91,
      location: "Mumbai Studio",
      skills: ["Premiere Pro", "Color Grading", "Sound Mixing", "Conforming"]
    },
    {
      id: "user-4",
      name: "Daniel Thomas",
      role: "Production Member",
      title: "Lead 3D Artist",
      email: "daniel@vertex.com",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      status: "Available",
      currentProject: "Project Atlas",
      utilization: 64,
      location: "London Studio",
      skills: ["Blender", "Unreal Engine 5", "Houdini", "Lighting & Shading"]
    },
    {
      id: "user-5",
      name: "Maya Patel",
      role: "Production Member",
      title: "Creative Art Director",
      email: "maya@vertex.com",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
      status: "Busy",
      currentProject: "Project Nova",
      utilization: 78,
      location: "New York Studio",
      skills: ["Visual Direction", "Typography", "Figma", "Concept Art"]
    },
    {
      id: "user-6",
      name: "Sanjay Verma",
      role: "Production Member",
      title: "Sound & Audio Engineer",
      email: "sanjay@vertex.com",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
      status: "Available",
      currentProject: "Project Nova",
      utilization: 58,
      location: "Berlin Studio",
      skills: ["Foley", "Spatial Audio", "Logic Pro", "Mastering"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "Project Aurora",
      code: "AUR-2026",
      client: "Nike Global",
      clientContact: "Sarah Jenkins (Creative VP)",
      owner: "Alex Morgan",
      ownerId: "user-1",
      members: ["user-2", "user-3", "user-4"],
      deadline: "2026-09-18",
      startDate: "2026-08-15",
      status: "In Production",
      priority: "High",
      progress: 72,
      budget: "$145,000",
      description: "Global Fall campaign launch video suite encompassing motion graphic toolkits, 3D hero product reveals, and localized social assets.",
      tags: ["Commercial", "3D Motion", "CGI", "Campaign"],
      risks: "Tight turnaround on final color grading conform for European broadcast."
    },
    {
      id: "proj-2",
      name: "Project Nova",
      code: "NOV-2026",
      client: "Samsung Electronics",
      clientContact: "David Kim (Head of Brand)",
      owner: "Alex Morgan",
      ownerId: "user-1",
      members: ["user-5", "user-6"],
      deadline: "2026-09-22",
      startDate: "2026-08-28",
      status: "In Production",
      priority: "Medium",
      progress: 48,
      budget: "$98,000",
      description: "Next-gen Galaxy ecosystem interactive digital showcase and 60-second broadcast spot.",
      tags: ["Digital", "VFX", "Product"],
      risks: "Awaiting final localized copy approvals from Seoul brand team."
    },
    {
      id: "proj-3",
      name: "Project Atlas",
      code: "ATL-2026",
      client: "Adobe Systems",
      clientContact: "Elena Rostova (Global Brand Director)",
      owner: "Alex Morgan",
      ownerId: "user-1",
      members: ["user-2", "user-4"],
      deadline: "2026-09-12",
      startDate: "2026-08-01",
      status: "Client Review",
      priority: "Critical",
      progress: 91,
      budget: "$210,000",
      description: "Adobe MAX 2026 Keynote Opening sequence and experiential 3D spatial motion graphics package.",
      tags: ["Keynote", "Experiential", "Motion"],
      risks: "Sign-off pending final arena screen color calibration."
    },
    {
      id: "proj-4",
      name: "Project Zenith",
      code: "ZEN-2026",
      client: "Spotify Music",
      clientContact: "Marcus Thorne (Lead Producer)",
      owner: "Alex Morgan",
      ownerId: "user-1",
      members: ["user-3", "user-5", "user-6"],
      deadline: "2026-09-29",
      startDate: "2026-09-01",
      status: "Planning",
      priority: "Low",
      progress: 24,
      budget: "$65,000",
      description: "End of Year Wrapped dynamic artist promo templates and custom motion graphics automation.",
      tags: ["Branding", "Social", "Design System"],
      risks: "On schedule."
    }
  ],
  tasks: [
    {
      id: "task-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Creative Brief & Brand Asset Audit",
      assigneeId: "user-5",
      assigneeName: "Maya Patel",
      status: "Completed",
      priority: "High",
      startDate: "2026-08-16",
      dueDate: "2026-08-20",
      description: "Review brand guideline packet, extract 3D CAD assets and build master moodboards.",
      progress: 100,
      commentsCount: 3,
      attachmentsCount: 4
    },
    {
      id: "task-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Storyboard & Styleframe Development",
      assigneeId: "user-2",
      assigneeName: "Rahul Kumar",
      status: "Completed",
      priority: "High",
      startDate: "2026-08-21",
      dueDate: "2026-08-28",
      description: "Deliver 12-frame key narrative sequence depicting the athletic footwear physics and material breakdown.",
      progress: 100,
      commentsCount: 7,
      attachmentsCount: 2
    },
    {
      id: "task-3",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "3D Shoe Rigging & Physics Simulation",
      assigneeId: "user-4",
      assigneeName: "Daniel Thomas",
      status: "Completed",
      priority: "Critical",
      startDate: "2026-08-26",
      dueDate: "2026-09-02",
      description: "Construct deformation rigs and micro-fabric knit simulation in Cinema4D / Houdini.",
      progress: 100,
      commentsCount: 4,
      attachmentsCount: 1
    },
    {
      id: "task-4",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Hero 3D Animation & Motion Passes",
      assigneeId: "user-2",
      assigneeName: "Rahul Kumar",
      status: "In Progress",
      priority: "Critical",
      startDate: "2026-09-02",
      dueDate: "2026-09-10",
      description: "Animate camera sweeps, dynamic lighting transitions and particle shockwaves for 0:15 and 0:30 cutdowns.",
      progress: 75,
      commentsCount: 9,
      attachmentsCount: 3
    },
    {
      id: "task-5",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Video Edit & Dynamic Color Conforming",
      assigneeId: "user-3",
      assigneeName: "Priya Sharma",
      status: "In Progress",
      priority: "High",
      startDate: "2026-09-04",
      dueDate: "2026-09-12",
      description: "Assemble rough cut against composer track and build HDR ACES color grade.",
      progress: 60,
      commentsCount: 2,
      attachmentsCount: 2
    },
    {
      id: "task-6",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Sound Design & Surround Mix",
      assigneeId: "user-6",
      assigneeName: "Sanjay Verma",
      status: "Not Started",
      priority: "Medium",
      startDate: "2026-09-11",
      dueDate: "2026-09-15",
      description: "Custom foley, tactile bass drops and Dolby Atmos master mix.",
      progress: 0,
      commentsCount: 0,
      attachmentsCount: 0
    },
    {
      id: "task-7",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Final 4K Master Render & Delivery",
      assigneeId: "user-2",
      assigneeName: "Rahul Kumar",
      status: "Not Started",
      priority: "High",
      startDate: "2026-09-16",
      dueDate: "2026-09-18",
      description: "ProRes 4444 XQ master export and automated web/broadcast transcode delivery.",
      progress: 0,
      commentsCount: 0,
      attachmentsCount: 0
    },
    {
      id: "task-8",
      projectId: "proj-2",
      projectName: "Project Nova",
      title: "Galaxy Ecosystem UI Design System",
      assigneeId: "user-5",
      assigneeName: "Maya Patel",
      status: "In Progress",
      priority: "High",
      startDate: "2026-08-30",
      dueDate: "2026-09-08",
      description: "Vector screen rebuilds and glowing holographic UI element kit in Figma/Illustrator.",
      progress: 80,
      commentsCount: 5,
      attachmentsCount: 6
    },
    {
      id: "task-9",
      projectId: "proj-3",
      projectName: "Project Atlas",
      title: "Keynote 3D Spatial Environment Render",
      assigneeId: "user-4",
      assigneeName: "Daniel Thomas",
      status: "In Review",
      priority: "Critical",
      startDate: "2026-08-20",
      dueDate: "2026-09-06",
      description: "8K curved arena projection mapping sequence rendered in Redshift.",
      progress: 95,
      commentsCount: 11,
      attachmentsCount: 5
    }
  ],
  schedules: [
    {
      id: "sched-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Rahul Kumar",
      date: "2026-09-05",
      startTime: "10:00",
      endTime: "13:00",
      title: "Hero 3D Animation & Motion Passes",
      type: "Production",
      color: "#356AE6",
      description: "Refining camera keyframes and particle physics for Nike Hero cutdown."
    },
    {
      id: "sched-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-3",
      userName: "Priya Sharma",
      date: "2026-09-05",
      startTime: "14:00",
      endTime: "16:30",
      title: "Color Conform & Editorial Assembly",
      type: "Production",
      color: "#12B76A",
      description: "ACES color pipeline setup and timeline sync with audio tracks."
    },
    {
      id: "sched-3",
      projectId: "proj-3",
      projectName: "Project Atlas",
      userId: "user-4",
      userName: "Daniel Thomas",
      date: "2026-09-05",
      startTime: "09:30",
      endTime: "12:00",
      title: "8K Spatial Arena Render Optimization",
      type: "Review",
      color: "#F79009",
      description: "Optimizing volumetric smoke passes to reduce render farm compute costs."
    },
    {
      id: "sched-4",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-1",
      userName: "Alex Morgan",
      date: "2026-09-05",
      startTime: "16:30",
      endTime: "17:30",
      title: "Nike Creative Director Review Call",
      type: "Client Call",
      color: "#7A5AF8",
      description: "Presenting V2 animatic timeline to Sarah Jenkins and marketing leads."
    },
    {
      id: "sched-5",
      projectId: "proj-2",
      projectName: "Project Nova",
      userId: "user-5",
      userName: "Maya Patel",
      date: "2026-09-06",
      startTime: "10:00",
      endTime: "13:00",
      title: "Holographic UI Vector Generation",
      type: "Production",
      color: "#356AE6",
      description: "Screen mockups and motion vector curves for Samsung Galaxy showcase."
    },
    {
      id: "sched-6",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Rahul Kumar",
      date: "2026-09-06",
      startTime: "14:00",
      endTime: "17:00",
      title: "Lighting & Shading Render Pass",
      type: "Production",
      color: "#356AE6",
      description: "Multi-channel EXR exports for video comping."
    }
  ],
  deliverables: [
    {
      id: "deliv-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Social Cutdown V1 (9:16)",
      fileName: "Nike_Aurora_Social_V1_ProRes.mov",
      fileSize: "1.4 GB",
      ownerId: "user-3",
      ownerName: "Priya Sharma",
      version: "v1.2",
      dueDate: "2026-09-10",
      submittedDate: "2026-09-04",
      status: "In Review",
      reviewer: "Alex Morgan",
      comment: "Updated cut with higher energy pacing during the second 5 seconds.",
      previewUrl: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "deliv-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Hero Film 30s Motion Preview",
      fileName: "Nike_Aurora_Hero30s_V2_Draft.mp4",
      fileSize: "840 MB",
      ownerId: "user-2",
      ownerName: "Rahul Kumar",
      version: "v2.0",
      dueDate: "2026-09-14",
      submittedDate: "2026-09-04 18:30",
      status: "Submitted",
      reviewer: "Alex Morgan",
      comment: "Full 3D motion pass added with final sneaker geometry and particle splash.",
      previewUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "deliv-3",
      projectId: "proj-3",
      projectName: "Project Atlas",
      title: "Adobe Keynote 8K Spatial Loop Master",
      fileName: "Adobe_Atlas_Keynote_8K_Master_v3.mov",
      fileSize: "12.8 GB",
      ownerId: "user-4",
      ownerName: "Daniel Thomas",
      version: "v3.1",
      dueDate: "2026-09-08",
      submittedDate: "2026-09-03",
      status: "Approved",
      reviewer: "Alex Morgan",
      comment: "Approved by Elena at Adobe. Ready for staging server ingestion.",
      previewUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "deliv-4",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Final 4K Broadcast Master Pack",
      fileName: "Nike_Aurora_Master_Suite_UHD.zip",
      fileSize: "28.4 GB",
      ownerId: "user-2",
      ownerName: "Rahul Kumar",
      version: "v1.0",
      dueDate: "2026-09-18",
      submittedDate: "-",
      status: "Pending",
      reviewer: "Alex Morgan",
      comment: "Will be generated once audio stems and client approvals lock.",
      previewUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80"
    }
  ],
  messages: [
    {
      id: "conv-1",
      type: "channel",
      name: "#project-aurora",
      projectId: "proj-1",
      unread: 1,
      pinned: true,
      lastActive: "10 mins ago",
      participants: ["user-1", "user-2", "user-3", "user-4"],
      thread: [
        {
          id: "m-1",
          senderId: "user-1",
          senderName: "Alex Morgan",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          time: "08:45 AM",
          text: "Team, Nike confirmed they love the direction of the styleframes. Let's push for the 3D animatic delivery today.",
          attachments: []
        },
        {
          id: "m-2",
          senderId: "user-2",
          senderName: "Rahul Kumar",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
          time: "09:12 AM",
          text: "Hi Alex! I've completed the first full animation pass for Aurora Hero 30s. The dynamics and camera transitions feel super responsive.",
          attachments: ["Nike_Aurora_Preview_Clip.mp4"]
        },
        {
          id: "m-3",
          senderId: "user-1",
          senderName: "Alex Morgan",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          time: "09:18 AM",
          text: "Great work Rahul! Please upload the high-res deliverable to the Deliverables tab so we can do a structured review before the client call.",
          attachments: []
        },
        {
          id: "m-4",
          senderId: "user-3",
          senderName: "Priya Sharma",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
          time: "09:35 AM",
          text: "The final edit timeline is pre-assembled on my end. As soon as Rahul's EXR passes drop into shared storage, I'll hit the color conform.",
          attachments: []
        }
      ]
    },
    {
      id: "conv-2",
      type: "channel",
      name: "#project-nova",
      projectId: "proj-2",
      unread: 0,
      pinned: false,
      lastActive: "1 hour ago",
      participants: ["user-1", "user-5", "user-6"],
      thread: [
        {
          id: "m-5",
          senderId: "user-5",
          senderName: "Maya Patel",
          avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
          time: "Yesterday 4:20 PM",
          text: "Samsung UI vector tokens have been uploaded to Figma. @Sanjay have you started on the futuristic haptic sound cues?",
          attachments: ["Samsung_Ecosystem_Tokens.fig"]
        },
        {
          id: "m-6",
          senderId: "user-6",
          senderName: "Sanjay Verma",
          avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
          time: "Yesterday 5:10 PM",
          text: "Yes, generated 8 micro-interaction audio cues. Synthesizers calibrated to Samsung brand frequencies.",
          attachments: []
        }
      ]
    },
    {
      id: "conv-3",
      type: "channel",
      name: "#project-atlas",
      projectId: "proj-3",
      unread: 0,
      pinned: false,
      lastActive: "Yesterday",
      participants: ["user-1", "user-2", "user-4"],
      thread: [
        {
          id: "m-7",
          senderId: "user-4",
          senderName: "Daniel Thomas",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
          time: "Sep 3, 2:15 PM",
          text: "8K keynote spatial renders are complete. Render farm finished 3 hours ahead of target.",
          attachments: []
        }
      ]
    },
    {
      id: "conv-4",
      type: "direct",
      name: "Rahul Kumar",
      targetUserId: "user-2",
      userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      userRole: "Lead Motion Designer",
      unread: 0,
      pinned: true,
      lastActive: "5 mins ago",
      thread: [
        {
          id: "dm-1",
          senderId: "user-2",
          senderName: "Rahul Kumar",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
          time: "09:02 AM",
          text: "Alex, quick question on the Nike sole particle sim — should we keep the neon volt accent or stick to pure white spark?",
          attachments: []
        },
        {
          id: "dm-2",
          senderId: "user-1",
          senderName: "Alex Morgan",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          time: "09:05 AM",
          text: "Let's stick with the neon volt accent, it matches Nike's EMEA retail launch palette.",
          attachments: []
        }
      ]
    },
    {
      id: "conv-5",
      type: "direct",
      name: "Priya Sharma",
      targetUserId: "user-3",
      userAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      userRole: "Senior Video Editor",
      unread: 0,
      pinned: false,
      lastActive: "25 mins ago",
      thread: [
        {
          id: "dm-3",
          senderId: "user-3",
          senderName: "Priya Sharma",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
          time: "08:50 AM",
          text: "Good morning Alex! I scheduled my afternoon block for Aurora conforming. Let me know if you need me on the Samsung sync.",
          attachments: []
        }
      ]
    }
  ],
  emails: [
    {
      id: "email-1",
      sender: "Sarah Jenkins",
      senderEmail: "s.jenkins@nike.com",
      clientCompany: "Nike Global",
      recipient: "alex.morgan@vertex.com",
      subject: "Aurora Campaign — Revision Notes & Timeline Lock",
      date: "Today, 08:30 AM",
      folder: "inbox",
      starred: true,
      read: false,
      snippet: "Hi Alex & Vertex Team, We've reviewed the latest animation preview. The motion dynamics look extraordinary...",
      body: `Hi Alex and the Vertex Production team,

We have concluded our internal leadership review of the Nike Aurora Fall Campaign preview. Overall, the visual energy and shoe deformation dynamics are stellar.

We have two minor refinement notes before the 4K broadcast render:
1. Increase the exposure on the flyknit micro-texture in scene 03 by approx +0.5 stops.
2. Ensure the Nike Swoosh lockup holds for exactly 2.5 seconds in the outro.

Our media buy locks this Friday. Can you confirm we are on track for final master delivery by September 18th?

Best regards,
Sarah Jenkins
VP Creative & Brand Experience | Nike Global`,
      attachments: [
        { name: "Nike_Aurora_Brand_Guidelines_V4.pdf", size: "8.2 MB" },
        { name: "Broadcast_Specs_EMEA.xlsx", size: "450 KB" }
      ]
    },
    {
      id: "email-2",
      sender: "Elena Rostova",
      senderEmail: "elena@adobe.com",
      clientCompany: "Adobe Systems",
      recipient: "alex.morgan@vertex.com",
      subject: "Project Atlas — Final Approval on Keynote Opening",
      date: "Yesterday, 04:15 PM",
      folder: "inbox",
      starred: true,
      read: true,
      snippet: "Alex, absolutely phenomenal work from Daniel and Rahul. Executive signoff has been granted for MAX 2026...",
      body: `Dear Alex,

Phenomenal work on the Project Atlas 8K spatial animation. Our executive team just signed off without a single revision. 

Please proceed with preparing the final staging package for the venue AV team.

Thank you and congratulations to the Vertex team on a flawless production!

Elena Rostova
Global Brand Director | Adobe Systems`,
      attachments: [
        { name: "Adobe_MAX_Signoff_Doc.pdf", size: "1.1 MB" }
      ]
    },
    {
      id: "email-3",
      sender: "David Kim",
      senderEmail: "david.kim@samsung.com",
      clientCompany: "Samsung Electronics",
      recipient: "alex.morgan@vertex.com",
      subject: "Samsung Nova — Feedback on UI Hologram Concept",
      date: "Sep 3, 11:20 AM",
      folder: "inbox",
      starred: false,
      read: true,
      snippet: "Hi Alex, The team in Seoul checked Maya's UI token mockups. We love the glass tint, but let's calibrate...",
      body: `Hi Alex,

The engineering and design teams in Seoul reviewed Maya's holographic UI vectors. We love the translucent gradient shading. 

Let's schedule a 20-minute sync early next week to discuss final localized Korean typography kerning.

Regards,
David Kim
Head of Brand Marketing | Samsung Electronics`,
      attachments: []
    },
    {
      id: "email-4",
      sender: "Alex Morgan",
      senderEmail: "alex.morgan@vertex.com",
      clientCompany: "Vertex Operations",
      recipient: "s.jenkins@nike.com",
      subject: "RE: Project Aurora Production Milestone Schedule",
      date: "Sep 2, 05:40 PM",
      folder: "sent",
      starred: false,
      read: true,
      snippet: "Hi Sarah, Following up with the approved production calendar and team allocation for the Aurora shoot...",
      body: `Hi Sarah,

As promised, attached is our complete production schedule detailing 3D animation passes, color conforming, and broadcast QA. 

Rahul and Priya are dedicated to your deliverables and we will have the next cut ready ahead of our review call.

Warm regards,
Alex Morgan
Executive Producer | Vertex`,
      attachments: [
        { name: "Vertex_Aurora_Production_Milestones.pdf", size: "3.4 MB" }
      ]
    }
  ],
  notifications: [
    {
      id: "notif-1",
      title: "Hero Film 30s Deliverable Submitted",
      message: "Rahul Kumar submitted 'Hero Film 30s Motion Preview (v2.0)' for Project Aurora.",
      type: "deliverable",
      time: "10 mins ago",
      read: false,
      target: "deliverables",
      targetId: "deliv-2"
    },
    {
      id: "notif-2",
      title: "Client Email Received",
      message: "Sarah Jenkins (Nike Global) sent revision notes for Project Aurora.",
      type: "mail",
      time: "45 mins ago",
      read: false,
      target: "mail",
      targetId: "email-1"
    },
    {
      id: "notif-3",
      title: "Task Completed",
      message: "Daniel Thomas completed '3D Shoe Rigging & Physics Simulation'.",
      type: "task",
      time: "2 hours ago",
      read: true,
      target: "tasks",
      targetId: "task-3"
    },
    {
      id: "notif-4",
      title: "Upcoming Project Deadline",
      message: "Project Atlas (Adobe) keynote master due in 7 days.",
      type: "project",
      time: "5 hours ago",
      read: true,
      target: "projects",
      targetId: "proj-3"
    },
    {
      id: "notif-5",
      title: "Production Schedule Blocked",
      message: "Alex Morgan scheduled 3 hours for Priya Sharma on Project Aurora.",
      type: "calendar",
      time: "Yesterday",
      read: true,
      target: "calendar",
      targetId: "sched-2"
    }
  ],
  activityTimeline: [
    {
      id: "act-1",
      user: "Rahul Kumar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      action: "submitted deliverable",
      target: "Hero Film 30s Motion Preview v2.0",
      project: "Project Aurora",
      time: "10 mins ago"
    },
    {
      id: "act-2",
      user: "Sarah Jenkins (Nike)",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      action: "sent revision notes",
      target: "Aurora Campaign — Revision Notes",
      project: "Project Aurora",
      time: "45 mins ago"
    },
    {
      id: "act-3",
      user: "Alex Morgan",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      action: "scheduled production block",
      target: "Priya Sharma (14:00 - 16:30)",
      project: "Project Aurora",
      time: "1 hour ago"
    },
    {
      id: "act-4",
      user: "Daniel Thomas",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      action: "completed task",
      target: "Keynote 3D Spatial Environment Render",
      project: "Project Atlas",
      time: "3 hours ago"
    },
    {
      id: "act-5",
      user: "Elena Rostova (Adobe)",
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
      action: "approved deliverable",
      target: "Adobe Keynote 8K Spatial Loop Master",
      project: "Project Atlas",
      time: "Yesterday"
    }
  ],
  settings: {
    workingHoursStart: "09:00",
    workingHoursEnd: "18:00",
    timezone: "UTC+05:30 (IST)",
    emailNotifs: true,
    taskNotifs: true,
    chatNotifs: true,
    deadlineAlerts: true,
    compactView: false,
    theme: "light"
  }
};
