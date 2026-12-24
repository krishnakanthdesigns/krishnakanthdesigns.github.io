
// Vertex FLOWOPS - Production Operating System
// Built for high performance, stateful enterprise production operations

const initialData = {
  currentUser: {
    id: "user-1",
    name: "Shalin Ruth",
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
      employeeId: "VTX-0842",
      name: "Shalin Ruth",
      role: "Project Owner",
      title: "Executive Producer",
      email: "owner@vertex.com",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      status: "Available",
      currentProject: "Project Aurora",
      utilization: 84,
      location: "Australia",
      joinDate: "March 2021",
      reportingManager: "VP of Global Studio Operations",
      skills: ["Resource Planning", "Executive Review", "Client Liaison", "Budgeting"]
    },
    {
      id: "user-2",
      employeeId: "VTX-1194",
      name: "Krishnakanth",
      role: "Production Member",
      title: "Lead Motion Designer",
      email: "member@vertex.com",
      avatar: "./krishnakanth.jpg",
      status: "Available",
      currentProject: "Project Aurora",
      utilization: 72,
      location: "Chennai Studio",
      joinDate: "January 2023",
      reportingManager: "Shalin Ruth (Project Owner)",
      skills: ["After Effects", "Cinema 4D", "3D Motion", "Styleframing"]
    },
    {
      id: "user-3",
      employeeId: "VTX-1420",
      name: "Priya Sharma",
      role: "Production Member",
      title: "Senior Video Editor",
      email: "priya@vertex.com",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      status: "In Production",
      currentProject: "Project Aurora",
      utilization: 91,
      location: "Mumbai Studio",
      joinDate: "June 2022",
      reportingManager: "Shalin Ruth (Project Owner)",
      skills: ["Premiere Pro", "Color Grading", "Sound Mixing", "Conforming"]
    },
    {
      id: "user-4",
      employeeId: "VTX-1508",
      name: "Daniel Thomas",
      role: "Production Member",
      title: "Lead 3D Artist",
      email: "daniel@vertex.com",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      status: "Available",
      currentProject: "Project Atlas",
      utilization: 64,
      location: "London Studio",
      joinDate: "November 2022",
      reportingManager: "Shalin Ruth (Project Owner)",
      skills: ["Blender", "Unreal Engine 5", "Houdini", "Lighting & Shading"]
    },
    {
      id: "user-5",
      employeeId: "VTX-1632",
      name: "Maya Patel",
      role: "Production Member",
      title: "Creative Art Director",
      email: "maya@vertex.com",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
      status: "Busy",
      currentProject: "Project Nova",
      utilization: 78,
      location: "New York Studio",
      joinDate: "August 2021",
      reportingManager: "Shalin Ruth (Project Owner)",
      skills: ["Visual Direction", "Typography", "Figma", "Concept Art"]
    },
    {
      id: "user-6",
      employeeId: "VTX-1790",
      name: "Sanjay Verma",
      role: "Production Member",
      title: "Sound & Audio Engineer",
      email: "sanjay@vertex.com",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
      status: "Available",
      currentProject: "Project Nova",
      utilization: 58,
      location: "Berlin Studio",
      joinDate: "February 2024",
      reportingManager: "Shalin Ruth (Project Owner)",
      skills: ["Foley", "Spatial Audio", "Logic Pro", "Mastering"]
    },
    {
      id: "user-qc",
      employeeId: "VTX-0402",
      name: "Marcus Vance (QC Lead)",
      role: "Quality Controller",
      title: "Lead Quality Controller & Broadcast Compliance",
      email: "qc@vertex.com",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
      status: "Available",
      currentProject: "Global QC Suite",
      utilization: 60,
      location: "London QC Hub",
      joinDate: "September 2020",
      reportingManager: "Global Quality Director",
      skills: ["Quality Control", "Broadcast Master Specs", "Dolby Compliance", "Color Grading QA"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "Project Aurora",
      code: "AUR-2026",
      client: "Nike Global",
      clientContact: "Sarah Jenkins (Creative VP)",
      owner: "Shalin Ruth",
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
      owner: "Shalin Ruth",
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
      owner: "Shalin Ruth",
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
      owner: "Shalin Ruth",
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
      status: "Finished",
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
      assigneeName: "Krishnakanth",
      status: "Finished",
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
      status: "Finished",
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
      assigneeName: "Krishnakanth",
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
      title: "Nike Sole Shader Refinement & Color Conform",
      assigneeId: "user-2",
      assigneeName: "Krishnakanth",
      status: "Reworks Assigned",
      priority: "High",
      startDate: "2026-09-04",
      dueDate: "2026-09-08",
      description: "Adjust neon volt highlights and texture specular map based on QC Lead compliance notes.",
      progress: 30,
      commentsCount: 4,
      attachmentsCount: 1
    },
    {
      id: "task-8",
      projectId: "proj-1",
      projectName: "Project Aurora",
      title: "Final 4K Master Render & Delivery",
      assigneeId: "user-2",
      assigneeName: "Krishnakanth",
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
      id: "task-9",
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
      id: "task-10",
      projectId: "proj-3",
      projectName: "Project Atlas",
      title: "Keynote 3D Spatial Environment Render",
      assigneeId: "user-4",
      assigneeName: "Daniel Thomas",
      status: "In Progress",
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
    // --- Monday (Sep 1) ---
    {
      id: "sched-mon-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-01",
      dayKey: "Monday",
      startTime: "09:30",
      endTime: "12:30",
      title: "Storyboards & Styleframe Lookdev",
      type: "Production",
      status: "Finished",
      holdReason: "",
      assignedToQC: true,
      qcInspector: "Marcus Vance (QC Lead)",
      color: "#356AE6",
      description: "Initial footwear material lookdev and camera breakdown passes."
    },
    {
      id: "sched-mon-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-01",
      dayKey: "Monday",
      startTime: "14:00",
      endTime: "17:00",
      title: "Houdini Particle Caching",
      type: "Production",
      status: "Finished",
      holdReason: "",
      assignedToQC: false,
      qcInspector: "",
      color: "#356AE6",
      description: "Cache smoke and sole contact dust simulations for motion pass."
    },

    // --- Tuesday (Sep 2) ---
    {
      id: "sched-tue-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-02",
      dayKey: "Tuesday",
      startTime: "10:00",
      endTime: "13:00",
      title: "3D Rigging & Shoe Dynamics Conform",
      type: "Production",
      status: "Finished",
      holdReason: "",
      assignedToQC: true,
      qcInspector: "Marcus Vance (QC Lead)",
      color: "#356AE6",
      description: "Rigging flex controllers on the sole cushioning unit."
    },
    {
      id: "sched-tue-2",
      projectId: "proj-3",
      projectName: "Project Atlas",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-02",
      dayKey: "Tuesday",
      startTime: "14:30",
      endTime: "16:30",
      title: "Keynote 8K Spatial Loop Sync",
      type: "Review",
      status: "Finished",
      holdReason: "",
      assignedToQC: false,
      qcInspector: "",
      color: "#7A5AF8",
      description: "Synchronizing seamless looping points across 12 arena screen displays."
    },

    // --- Wednesday (Sep 3) ---
    {
      id: "sched-wed-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-03",
      dayKey: "Wednesday",
      startTime: "09:30",
      endTime: "12:30",
      title: "Hero 3D Animation & Motion Passes",
      type: "Production",
      status: "Finished",
      holdReason: "",
      assignedToQC: true,
      qcInspector: "Marcus Vance (QC Lead)",
      color: "#356AE6",
      description: "Refining hero camera sweeping moves and sole impact bounce."
    },
    {
      id: "sched-wed-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-03",
      dayKey: "Wednesday",
      startTime: "14:00",
      endTime: "17:00",
      title: "Octane Lighting & Shading Render Pass",
      type: "Production",
      status: "Finished",
      holdReason: "",
      assignedToQC: false,
      qcInspector: "",
      color: "#356AE6",
      description: "Studio HDRI lighting conform with neon accent rim lights."
    },

    // --- Thursday (Sep 4) ---
    {
      id: "sched-thu-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-04",
      dayKey: "Thursday",
      startTime: "10:00",
      endTime: "13:00",
      title: "Nike Sole Shader Refinement",
      type: "Production",
      status: "On Hold",
      holdReason: "Awaiting updated high-res specular maps from Nike design portal",
      assignedToQC: false,
      qcInspector: "",
      color: "#F79009",
      description: "Neon volt highlight balancing and transparent rubber sole lookdev."
    },
    {
      id: "sched-thu-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-04",
      dayKey: "Thursday",
      startTime: "14:00",
      endTime: "16:30",
      title: "Compositing & Depth Passes (Nuke)",
      type: "Production",
      status: "Finished",
      holdReason: "",
      assignedToQC: false,
      qcInspector: "",
      color: "#356AE6",
      description: "Z-depth fog, motion blur reconstruction, and bloom conform."
    },

    // --- Friday (Sep 5 - Today) ---
    {
      id: "sched-fri-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-05",
      dayKey: "Friday",
      startTime: "10:00",
      endTime: "13:00",
      title: "Final 4K Master Video & Social Cutdown Conform",
      type: "Production",
      status: "In Progress",
      holdReason: "",
      assignedToQC: false,
      qcInspector: "",
      color: "#356AE6",
      description: "9:16 vertical crop adaptation and master ProRes 4444 conform."
    },
    {
      id: "sched-fri-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-2",
      userName: "Krishnakanth",
      date: "2026-09-05",
      dayKey: "Friday",
      startTime: "14:30",
      endTime: "17:00",
      title: "Technical QC Verification & Broadcast Handoff",
      type: "Review",
      status: "Scheduled",
      holdReason: "",
      assignedToQC: false,
      qcInspector: "",
      color: "#7A5AF8",
      description: "Final check with Marcus Vance before client portal dispatch."
    },

    // Other team members support
    {
      id: "sched-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-3",
      userName: "Priya Sharma",
      date: "2026-09-05",
      dayKey: "Friday",
      startTime: "14:00",
      endTime: "16:30",
      title: "Color Conform & Editorial Assembly",
      type: "Production",
      status: "In Progress",
      holdReason: "",
      assignedToQC: false,
      qcInspector: "",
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
      dayKey: "Friday",
      startTime: "09:30",
      endTime: "12:00",
      title: "8K Spatial Arena Render Optimization",
      type: "Review",
      status: "Finished",
      holdReason: "",
      assignedToQC: true,
      qcInspector: "Marcus Vance (QC Lead)",
      color: "#F79009",
      description: "Optimizing volumetric smoke passes to reduce render farm compute costs."
    },
    {
      id: "sched-4",
      projectId: "proj-1",
      projectName: "Project Aurora",
      userId: "user-1",
      userName: "Shalin Ruth",
      date: "2026-09-05",
      dayKey: "Friday",
      startTime: "16:30",
      endTime: "17:30",
      title: "Nike Creative Director Review Call",
      type: "Client Call",
      status: "Scheduled",
      holdReason: "",
      assignedToQC: false,
      qcInspector: "",
      color: "#7A5AF8",
      description: "Presenting V2 animatic timeline to Sarah Jenkins and marketing leads."
    }
  ],
  // Deliverables Hub: Dispatched to Clients AFTER QC Approval
  deliverables: [
    {
      id: "deliv-1",
      projectId: "proj-1",
      projectName: "Project Aurora",
      clientName: "Nike Global",
      title: "Social Cutdown V1 (9:16) Master Cut",
      fileName: "Nike_Aurora_Social_V1_ProRes4444.mov",
      fileSize: "1.4 GB",
      qcInspector: "Marcus Vance (QC Lead)",
      qcApprovalStatus: "Approved by QC",
      qcApprovedDate: "2026-09-04 17:45",
      qcDeadline: "2026-09-04",
      clientDeadline: "2026-09-05", // Today's Delivery
      isTodaysDelivery: true,
      dispatchStatus: "Ready for Client Dispatch", // "Ready for Client Dispatch", "Dispatched to Client", "Client Signed Off", "QC Rework Required"
      dispatchedDate: null,
      assignedCrewId: "user-2",
      assignedCrewName: "Krishnakanth",
      version: "v1.2_Master_QC_Passed",
      comment: "QC Verified: SMPTE broadcast bars pass, audio peak normalized to -24 LKFS. Zero dropped frames.",
      previewUrl: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "deliv-2",
      projectId: "proj-1",
      projectName: "Project Aurora",
      clientName: "Nike Global",
      title: "Nike Sole Shader & Specular Conform (VFX Pass)",
      fileName: "Nike_Aurora_Shader_Pass_V2_Review.exr",
      fileSize: "2.1 GB",
      qcInspector: "Marcus Vance (QC Lead)",
      qcApprovalStatus: "Feedback by QC",
      qcApprovedDate: "2026-09-05 11:30",
      qcDeadline: "2026-09-05",
      clientDeadline: "2026-09-08",
      isTodaysDelivery: false,
      dispatchStatus: "QC Rework Required",
      dispatchedDate: null,
      assignedCrewId: "user-2",
      assignedCrewName: "Krishnakanth",
      version: "v2.1_QC_Changes_Requested",
      comment: "QC Feedback: Neon volt rim lighting oversaturated in Rec.709 color gamut. Specular roughness on rubber sole needs reduction.",
      reworkNotes: "Reduce specular roughness from 0.45 to 0.28 and re-conform ACES tone mapping curve before client handoff.",
      previewUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "deliv-3",
      projectId: "proj-3",
      projectName: "Project Atlas",
      clientName: "Adobe Systems",
      title: "Adobe Keynote 8K Spatial Loop Master",
      fileName: "Adobe_Atlas_Keynote_8K_Master_v3.mov",
      fileSize: "12.8 GB",
      qcInspector: "Marcus Vance (QC Lead)",
      qcApprovalStatus: "Approved by QC",
      qcApprovedDate: "2026-09-03 14:10",
      qcDeadline: "2026-09-05",
      clientDeadline: "2026-09-05", // Today's Delivery
      isTodaysDelivery: true,
      dispatchStatus: "Client Signed Off",
      dispatchedDate: "2026-09-05 09:00",
      assignedCrewId: "user-4",
      assignedCrewName: "Daniel Thomas",
      version: "v3.1_Master_QC_Passed",
      comment: "Delivered & officially signed off by Adobe Brand Directors for staging server ingestion.",
      previewUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: "deliv-4",
      projectId: "proj-2",
      projectName: "Project Nova",
      clientName: "Samsung Electronics",
      title: "Galaxy Ecosystem Interactive Digital Showcase (4K Cut)",
      fileName: "Samsung_Nova_4K_Interactive_QC_Pass.zip",
      fileSize: "4.2 GB",
      qcInspector: "Elena Rostova (Senior QA)",
      qcApprovalStatus: "Approved by QC",
      qcApprovedDate: "2026-09-05 01:15",
      qcDeadline: "2026-09-05",
      clientDeadline: "2026-09-06",
      isTodaysDelivery: false,
      dispatchStatus: "Ready for Client Dispatch",
      dispatchedDate: null,
      assignedCrewId: "user-5",
      assignedCrewName: "Maya Patel",
      version: "v1.0_QC_Passed",
      comment: "QC Verified: Holographic vector alpha channel clean, 60fps render holds steady across curved displays.",
      previewUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80"
    }
  ],
  // Quality Analysis Data: Week-wise analysis & categorised feedback/reworks
  qualityAnalysis: {
    overviewStats: {
      firstPassApprovalRate: "87.4%",
      totalReworksLogged: 14,
      avgTurnaroundHours: "3.2 hrs",
      topQualityCategory: "3D Animation Physics (96% Pass)"
    },
    weeklyTrends: [
      { week: "Week 33 (Aug 11-17)", totalCuts: 18, passed: 15, reworks: 3, passRate: 83.3 },
      { week: "Week 34 (Aug 18-24)", totalCuts: 24, passed: 21, reworks: 3, passRate: 87.5 },
      { week: "Week 35 (Aug 25-31)", totalCuts: 31, passed: 28, reworks: 3, passRate: 90.3 },
      { week: "Week 36 (Sep 01-07, Current)", totalCuts: 22, passed: 20, reworks: 2, passRate: 91.0 }
    ],
    categories: [
      { name: "Color & LUT Compliance", totalIssues: 5, severity: "Medium", icon: "fa-palette", desc: "ACES color space gamma drift, broadcast luma peak overshoots." },
      { name: "Audio Loudness & Stem Sync", totalIssues: 3, severity: "Low", icon: "fa-volume-high", desc: "Dolby stereo dialogue normalization (-24 LKFS variance)." },
      { name: "3D Motion & Geometry Clipping", totalIssues: 4, severity: "High", icon: "fa-cube", desc: "Deformation mesh intersection and specular highlights jitter." },
      { name: "Asset Resolution & Encoding Specs", totalIssues: 2, severity: "Low", icon: "fa-file-video", desc: "ProRes 4444 XQ alpha channel container formatting." }
    ],
    memberFeedbackRoster: [
      {
        memberId: "user-2",
        memberName: "Krishnakanth",
        role: "Lead Motion Designer",
        avatar: "./krishnakanth.jpg",
        totalDeliveries: 16,
        reworksAssigned: 2,
        passRate: "87.5%",
        recentFeedback: "Sole neon volt specular shader needed 15% reduction for European broadcast standards.",
        lastFeedbackDate: "2026-09-04",
        status: "Active Rework in Progress"
      },
      {
        memberId: "user-3",
        memberName: "Priya Sharma",
        role: "Senior Video Editor",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        totalDeliveries: 12,
        reworksAssigned: 1,
        passRate: "91.7%",
        recentFeedback: "Audio crossfade on 0:18 transition required 2 frame padding.",
        lastFeedbackDate: "2026-08-29",
        status: "Resolved"
      },
      {
        memberId: "user-4",
        memberName: "Daniel Thomas",
        role: "Lead 3D Artist",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        totalDeliveries: 9,
        reworksAssigned: 1,
        passRate: "88.9%",
        recentFeedback: "8K arena projection curvature required 1.5x anti-aliasing sample boost.",
        lastFeedbackDate: "2026-09-02",
        status: "Resolved"
      },
      {
        memberId: "user-5",
        memberName: "Maya Patel",
        role: "Creative Art Director",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
        totalDeliveries: 14,
        reworksAssigned: 0,
        passRate: "100%",
        recentFeedback: "Zero technical reworks logged. All design system tokens passed on first QC cut.",
        lastFeedbackDate: "2026-09-03",
        status: "Clean Track Record"
      }
    ]
  },
  messages: [
    {
      id: "conv-1",
      type: "channel",
      name: "#project-aurora",
      projectId: "proj-1",
      unread: 1,
      pinned: true,
      lastActive: "10 mins ago",
      participants: ["user-1", "user-2", "user-3", "user-4", "user-qc"],
      thread: [
        {
          id: "m-1",
          senderId: "user-1",
          senderName: "Shalin Ruth",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          time: "08:45 AM",
          text: "Team, Nike confirmed they love the direction of the styleframes. Let's push for the 3D animatic delivery today.",
          attachments: []
        },
        {
          id: "m-2",
          senderId: "user-2",
          senderName: "Krishnakanth",
          avatar: "./krishnakanth.jpg",
          time: "09:12 AM",
          text: "Hi Shalin! I've completed the first full animation pass for Aurora Hero 30s. The dynamics and camera transitions feel super responsive.",
          attachments: ["Nike_Aurora_Preview_Clip.mp4"]
        },
        {
          id: "m-3",
          senderId: "user-1",
          senderName: "Shalin Ruth",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          time: "09:18 AM",
          text: "Great work Krishnakanth! When finished, mark your block as Finished in your Calendar. I'll route the pass to Marcus (QC Lead) to perform technical verification and upload the deliverable.",
          attachments: []
        },
        {
          id: "m-4",
          senderId: "user-3",
          senderName: "Priya Sharma",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
          time: "09:35 AM",
          text: "The final edit timeline is pre-assembled on my end. Ready for QC conform!",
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
        }
      ]
    },
    {
      id: "conv-4",
      type: "direct",
      name: "Krishnakanth",
      targetUserId: "user-2",
      userAvatar: "./krishnakanth.jpg",
      userRole: "Lead Motion Designer",
      unread: 0,
      pinned: true,
      lastActive: "5 mins ago",
      thread: [
        {
          id: "dm-1",
          senderId: "user-2",
          senderName: "Krishnakanth",
          avatar: "./krishnakanth.jpg",
          time: "09:02 AM",
          text: "Shalin, quick question on the Nike sole particle   should we keep the neon volt accent or stick to pure white spark?",
          attachments: []
        },
        {
          id: "dm-2",
          senderId: "user-1",
          senderName: "Shalin Ruth",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          time: "09:05 AM",
          text: "Let's keep the neon volt subtle. QC mentioned maintaining standard luma contrast for European screens.",
          attachments: []
        }
      ]
    }
  ],
  emails: [
    {
      id: "email-pm-1",
      recipientId: "user-2",
      sender: "Shalin Ruth (Project Owner)",
      senderEmail: "owner@vertex.com",
      recipient: "Krishnakanth <member@vertex.com>",
      subject: "New Task Assignment: Nike Aurora 9:16 Social Cutdown VFX Pass",
      date: "Today, 09:15 AM",
      folder: "inbox",
      priority: "High Priority",
      priorityColor: "#F79009",
      projectId: "proj-1",
      projectName: "Project Aurora",
      starred: true,
      read: false,
      snippet: "Hi Krishnakanth, assigned you the primary VFX styleframing and 9:16 vertical motion cutdown for Nike Aurora...",
      body: `Hi Krishnakanth,

I have officially assigned you the lead VFX pass for the Nike Aurora Social Cutdown V1 (9:16). 

Please review the brief specifications on your Task Board:
- Format: 9:16 Vertical 4K ProRes 4444
- Focus: Sole particle glow, neon volt accents, and fluid transitions.
- Internal QC Target: September 08, 14:00.

Reach out on Teams Chat if you need CAD asset re-exports from Daniel.

Best,
Shalin Ruth
Project Owner | Vertex FLOWOPS`
    },
    {
      id: "email-pm-2",
      recipientId: "user-2",
      sender: "Marcus Vance (QC Lead)",
      senderEmail: "qc@vertex.com",
      recipient: "Krishnakanth <member@vertex.com>",
      subject: "QC Reworks Assigned: Nike Sole Shader & Specular Roughness Conform",
      date: "Yesterday, 04:30 PM",
      folder: "inbox",
      priority: "Critical SLA",
      priorityColor: "#F04438",
      projectId: "proj-1",
      projectName: "Project Aurora",
      starred: true,
      read: false,
      snippet: "Krishnakanth, QC review complete for Nike Aurora shader pass. Please reduce specular roughness from 0.45 to 0.28...",
      body: `Hi Krishnakanth,

During the ACES color conformity check on the Nike Aurora sole shader, we spotted minor specular overexposure on the rubber outsole.

Required Fixes:
1. Reduce specular roughness from 0.45 to 0.28.
2. Conform ACES tone mapping curve to Rec.709 before client staging export.

Your task board has been updated with these rework notes. Let me know once the revised EXR sequence is ready for sign-off.

Regards,
Marcus Vance
Lead Quality Controller | Vertex QC Hub`
    },
    {
      id: "email-pm-3",
      recipientId: "user-2",
      sender: "Shalin Ruth (Project Owner)",
      senderEmail: "owner@vertex.com",
      recipient: "Krishnakanth <member@vertex.com>",
      subject: "Meeting Scheduled: Sprint Retrospective & Adobe Keynote Staging Sync",
      date: "Sep 03, 11:00 AM",
      folder: "inbox",
      priority: "Normal",
      priorityColor: "#64748B",
      projectId: "proj-3",
      projectName: "Project Atlas",
      starred: false,
      read: true,
      snippet: "Hi Krishnakanth, scheduled our bi-weekly creative sync for Friday at 16:30. We will review motion delivery cadence...",
      body: `Hi Krishnakanth,

I have scheduled a 30-minute sprint sync for this Friday at 16:30 in Studio Room A (and via Teams).

Agenda:
1. Celebrate the successful Adobe MAX 8K spatial sign-off!
2. Review upcoming bandwidth and render capacity for Samsung Galaxy interactive assets.
3. Open floor for workflow suggestions.

Calendar block has been synchronized with your Resource Planner.

Warm regards,
Shalin Ruth
Executive Producer & Project Owner`
    },    {
      id: "email-1",
      sender: "Sarah Jenkins (Nike Global)",
      senderEmail: "s.jenkins@nike.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Project   Global Fall Campaign Timeline & Delivery Schedule",
      date: "Today, 08:30 AM",
      folder: "inbox",
      priority: "Critical SLA",
      priorityColor: "#F04438",
      projectId: "proj-1",
      projectName: "Project Aurora",
      starred: true,
      read: false,
      snippet: "Hi Shalin, reviewing the latest 4K cutdown schedule for Nike Aurora. We are excited about Friday's review call...",
      actionLabel: "Dispatch QC Master",
      actionType: "dispatch",
      actionTarget: "deliv-1",
      body: `Hi Shalin,

Reviewing the latest 4K cutdown schedule for Nike Aurora. We are really impressed with the styleframes and lookdev tests your team shared earlier this week.

Could you ensure that the 9:16 social cutdown and the 30s hero cut are dispatched directly to our brand portal once internal QC verification is locked? Our media buying agency in Amsterdam needs final files by Monday 10:00 AM CET.

Looking forward to our sync today at 4:30 PM.

Warm regards,
Sarah Jenkins
VP of Global Creative Campaigns | Nike`
    },
    {
      id: "email-2",
      sender: "Elena Rostova (Adobe Brand)",
      senderEmail: "e.rostova@adobe.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Adobe MAX 2026 Keynote 8K Spatial   Staging Sign-Off",
      date: "Yesterday, 5:14 PM",
      folder: "inbox",
      priority: "High Priority",
      priorityColor: "#F79009",
      projectId: "proj-3",
      projectName: "Project Atlas",
      starred: true,
      read: false,
      snippet: "Shalin, the 8K spatial arena render passed all our curved display hardware checks at the Los Angeles Convention Center...",
      actionLabel: "View Deliverable",
      actionType: "view-deliv",
      actionTarget: "deliv-3",
      body: `Hi Shalin,

The 8K spatial arena render passed all our curved display hardware checks at the Los Angeles Convention Center. The color fidelity and volumetric depth in the 3D loop are sensational.

We have officially signed off on the master file in the Vertex portal.

Thank you to Daniel, Krishnakanth, and the entire Vertex team for pushing the envelope on this delivery!

Best,
Elena Rostova
Global Brand Director | Adobe`
    },
    {
      id: "email-3",
      sender: "David Kim (Samsung Electronics)",
      senderEmail: "d.kim@samsung.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Galaxy Ecosystem 4K Interactive Asset   Color LUT Compliance",
      date: "Yesterday, 2:40 PM",
      folder: "inbox",
      priority: "Critical SLA",
      priorityColor: "#F04438",
      projectId: "proj-2",
      projectName: "Project Nova",
      starred: false,
      read: false,
      snippet: "Hi Shalin, our Seoul creative leads reviewed the holographic screen mockups. Everything looks pristine...",
      actionLabel: "Assign Task to Crew",
      actionType: "assign-task",
      actionTarget: "proj-2",
      body: `Hi Shalin,

Our Seoul creative leads reviewed the holographic screen mockups. Everything looks pristine, particularly the 60fps glass refraction in the Galaxy showcase reel.

Please confirm whether the alpha channels have been transcoded in ProRes 4444 XQ format so our web engineering squad can begin interactive canvas deployment tomorrow.

Best regards,
David Kim
Head of Global Brand & Digital | Samsung Electronics`
    },
    {
      id: "email-4",
      sender: "Marcus Thorne (Spotify Music)",
      senderEmail: "m.thorne@spotify.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Spotify Wrapped   Dynamic Artist Motion Toolkits Kickoff",
      date: "Sep 04, 11:20 AM",
      folder: "inbox",
      priority: "High Priority",
      priorityColor: "#F79009",
      projectId: "proj-4",
      projectName: "Project Zenith",
      starred: false,
      read: true,
      snippet: "Hey Shalin, kicking off the 2026 Wrapped campaign suite. We'll need 45 customized kinetic typography toolkits...",
      actionLabel: "Block Calendar Capacity",
      actionType: "calendar-block",
      actionTarget: "proj-4",
      body: `Hey Shalin,

Kicking off the 2026 Wrapped campaign suite. We will need 45 customized kinetic typography toolkits and particle shaders for the global top artist reveals.

Could you share your team's available bandwidth across Cinema4D and After Effects for next week? Looking to book 180 production hours starting September 15th.

Cheers,
Marcus Thorne
Lead Executive Producer | Spotify Brand Studio`
    },
    {
      id: "email-5",
      sender: "Claire Vance (Apple Design Studio)",
      senderEmail: "c.vance@apple.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Keynote Product Reveal   Dolby Vision HDR Specs",
      date: "Sep 03, 04:15 PM",
      folder: "inbox",
      priority: "Critical SLA",
      priorityColor: "#F04438",
      projectId: "proj-1",
      projectName: "Project Aurora",
      starred: true,
      read: true,
      snippet: "Hi Shalin, sharing the updated PQ / Rec.2020 color target curve for the upcoming product introduction video...",
      actionLabel: "Quality Audit Notes",
      actionType: "qa-hub",
      actionTarget: "quality-analysis",
      body: `Hi Shalin,

Sharing the updated PQ / Rec.2020 color target curve for the upcoming product introduction video. Please ensure all specular highlights in the aluminum chassis render stay below 1,000 nits peak luma.

We appreciate the rapid turnaround from Krishnakanth on the styleframes.

Regards,
Claire Vance
Senior Art Director | Apple Product Marketing`
    },
    {
      id: "email-6",
      sender: "Alexander Wright (Netflix Creative)",
      senderEmail: "a.wright@netflix.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Global Originals Main Title   QC Inspection Report",
      date: "Sep 03, 09:45 AM",
      folder: "inbox",
      priority: "Medium",
      priorityColor: "#356AE6",
      projectId: "proj-1",
      projectName: "Project Aurora",
      starred: false,
      read: true,
      snippet: "Hello Vertex team, our post-production technical ops group in Los Angeles has completed the IMF inspection...",
      actionLabel: "Inspect QC Report",
      actionType: "qa-hub",
      actionTarget: "quality-analysis",
      body: `Hello Vertex team,

Our post-production technical ops group in Los Angeles has completed the IMF package inspection. The Atmos 7.1.4 spatial audio stems and Dolby Vision metadata synchronized cleanly with zero frame-level errors.

Looking forward to final archival handoff by end of week.

Warm regards,
Alexander Wright
Director of Post-Production Quality | Netflix`
    },
    {
      id: "email-7",
      sender: "Hana Takahashi (Sony Interactive)",
      senderEmail: "h.takahashi@sony.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "PlayStation Showcase   3D Hero CGI Teaser Milestone",
      date: "Sep 02, 06:10 PM",
      folder: "inbox",
      priority: "High Priority",
      priorityColor: "#F79009",
      projectId: "proj-3",
      projectName: "Project Atlas",
      starred: false,
      read: true,
      snippet: "Kon'nichiwa Shalin-san, the latest Unreal Engine 5 lookdev cinematic is approved with praise from Tokyo...",
      actionLabel: "Dispatch 4K Master",
      actionType: "dispatch",
      actionTarget: "deliv-3",
      body: `Kon'nichiwa Shalin-san,

The latest Unreal Engine 5 lookdev cinematic is approved with high praise from our Tokyo creative directors. The volumetric fog and photorealistic particle dynamics matched our game director's vision perfectly.

Please proceed with final 4K 120fps master exports.

Arigatou gozaimasu,
Hana Takahashi
Creative Director | Sony Interactive Entertainment`
    },
    {
      id: "email-8",
      sender: "Liam O'Connor (Red Bull Media House)",
      senderEmail: "l.oconnor@redbull.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Action Sports Doc   Color Conform & ACES LUT Delivery",
      date: "Sep 02, 01:25 PM",
      folder: "inbox",
      priority: "Medium",
      priorityColor: "#356AE6",
      projectId: "proj-1",
      projectName: "Project Aurora",
      starred: false,
      read: true,
      snippet: "Hi Shalin, thanks for sending over the DaVinci Resolve color conform project. Priya's grade on the mountain footage is stunning...",
      actionLabel: "View Audio Stems",
      actionType: "view-deliv",
      actionTarget: "deliv-2",
      body: `Hi Shalin,

Thanks for sending over the DaVinci Resolve color conform project. Priya's grade on the high-altitude mountain footage is absolutely stunning.

We've uploaded the final broadcast audio master (-24 LKFS stereo mix) to the project files tab for internal QC review.

Best,
Liam O'Connor
Senior Production Manager | Red Bull Media House`
    },
    {
      id: "email-9",
      sender: "Sophie Martin (Balenciaga Digital)",
      senderEmail: "s.martin@balenciaga.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Virtual Runway 3D Garment   Paris Fashion Week",
      date: "Sep 01, 11:50 AM",
      folder: "inbox",
      priority: "Normal",
      priorityColor: "#64748B",
      projectId: "proj-1",
      projectName: "Project Aurora",
      starred: false,
      read: true,
      snippet: "Bonjour Shalin, reviewing the Houdini cloth physics renders for our digital lookbook...",
      actionLabel: "Assign Simulation Pass",
      actionType: "assign-task",
      actionTarget: "proj-1",
      body: `Bonjour Shalin,

Reviewing the Houdini cloth physics renders for our digital lookbook. The drape dynamics on the silk coat look exceptionally lifelike.

Can we increase the sample rate on the shadow contact passes for the final 60-second editorial cut?

Merci beaucoup,
Sophie Martin
Head of Digital Imagery | Balenciaga Paris`
    },
    {
      id: "email-10",
      sender: "Julian Beck (BMW Motorsport)",
      senderEmail: "j.beck@bmw-group.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "All-Electric M-Series   CGI Automotive Reveal Sign-Off",
      date: "Aug 31, 04:30 PM",
      folder: "inbox",
      priority: "High Priority",
      priorityColor: "#F79009",
      projectId: "proj-1",
      projectName: "Project Aurora",
      starred: false,
      read: true,
      snippet: "Dear Shalin, our Munich executive board reviewed the final composite cut today. We are delighted with the result...",
      actionLabel: "Client Sign-off Status",
      actionType: "view-deliv",
      actionTarget: "deliv-2",
      body: `Dear Shalin,

Our Munich executive board reviewed the final composite cut today. We are delighted with the high-gloss reflections and dramatic camera motion your crew executed.

All deliverables for German and international broadcast syndication are officially approved.

Kind regards,
Julian Beck
Head of Brand Communications | BMW Group`
    },
    {
      id: "email-11",
      sender: "Grace Hopper (NVIDIA Omniverse)",
      senderEmail: "g.hopper@nvidia.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "GTC Keynote Real-Time Ray Tracing Benchmark Collaboration",
      date: "Aug 30, 02:15 PM",
      folder: "inbox",
      priority: "Normal",
      priorityColor: "#64748B",
      projectId: "proj-3",
      projectName: "Project Atlas",
      starred: false,
      read: true,
      snippet: "Hi Shalin, our engineers tested the Vertex 3D spatial scene in Omniverse USD format. Incredible framerate stability...",
      actionLabel: "Reply to NVIDIA",
      actionType: "reply-mail",
      actionTarget: "email-11",
      body: `Hi Shalin,

Our engineers tested the Vertex 3D spatial scene in Omniverse USD format. We experienced zero dropped frames during the multi-GPU real-time path-tracing simulation.

We would love to feature Vertex FLOWOPS as a flagship case study during Jensen's keynote.

Best,
Grace Hopper
Developer Relations Lead | NVIDIA`
    },
    {
      id: "email-12",
      sender: "Carlos Mendoza (Riot Games Esports)",
      senderEmail: "c.mendoza@riotgames.com",
      recipient: "Shalin Ruth <owner@vertex.com>",
      subject: "Worlds 2026 Finals Opening Holographic Stage Visuals",
      date: "Aug 29, 10:00 AM",
      folder: "inbox",
      priority: "High Priority",
      priorityColor: "#F79009",
      projectId: "proj-3",
      projectName: "Project Atlas",
      starred: false,
      read: true,
      snippet: "Hey Shalin, confirming receipt of the stage screen dimensions for the Shanghai stadium projection mapping...",
      actionLabel: "Block Stage Rehearsal",
      actionType: "calendar-block",
      actionTarget: "proj-3",
      body: `Hey Shalin,

Confirming receipt of the stage screen dimensions for the Shanghai stadium projection mapping. The resolution is 16,384 x 2,160 across 12 synchronized media servers.

Your team's motion toolkits and alpha loops are scheduled for technical rehearsal on September 24th.

Best,
Carlos Mendoza
Executive Broadcast Producer | Riot Games`
    }
  ],
  notifications: [
    {
      id: "notif-1",
      title: "• Deliverable Approved by QC",
      message: "Marcus Vance (QC Lead) verified and approved 'Social Cutdown V1 (9:16)' for Nike Global. Ready for client dispatch.",
      time: "10 mins ago",
      read: false,
      type: "deliverable",
      target: "deliverables",
      recipientRole: "Project Owner"
    },
    {
      id: "notif-2",
      title: "• Production Block Finished",
      message: "Krishnakanth marked 'Hero 3D Animation & Motion Passes' as FINISHED. Ready for PO to route to QC Inspector.",
      time: "25 mins ago",
      read: false,
      type: "calendar",
      target: "calendar",
      recipientRole: "Project Owner"
    },
    {
      id: "notif-member-1",
      title: "• Scheduled Production Block: Project Aurora",
      message: "Shalin Ruth (Project Owner) scheduled '3D Rigging & Shoe Dynamics Conform' for today (10:00 – 13:00).",
      time: "15 mins ago",
      read: false,
      type: "calendar",
      target: "calendar",
      recipientId: "user-2",
      recipientRole: "Production Member",
      assigneeId: "user-2"
    },
    {
      id: "notif-member-2",
      title: "• New Task Assigned: Project Aurora",
      message: "Shalin Ruth assigned 'Hero 3D Animation & Motion Passes' to you (Priority: High).",
      time: "1 hour ago",
      read: false,
      type: "task",
      target: "tasks",
      recipientId: "user-2",
      recipientRole: "Production Member",
      assigneeId: "user-2"
    }
  ],
  activityTimeline: [
    {
      id: "act-1",
      user: "Marcus Vance (QC Lead)",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
      action: "verified & approved deliverable",
      target: "Social Cutdown V1 (9:16)",
      project: "Project Aurora",
      time: "10m ago"
    },
    {
      id: "act-2",
      user: "Krishnakanth",
      avatar: "./krishnakanth.jpg",
      action: "marked production block as FINISHED",
      target: "Hero 3D Animation & Motion Passes",
      project: "Project Aurora",
      time: "25m ago"
    }
  ]
};

// Application State Store (Always default to Login screen on fresh opening)
class StateStore {
  constructor() {
    this.storageKey = 'vertex_flowops_state_v14';
    this.sessionKey = 'vertex_flowops_session_v14';

    // Check URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const forceAuthed = urlParams.get('authed') === 'true';

    // Clear stale session tokens so fresh visits / new tabs always show Login screen
    try {
      localStorage.removeItem('vertex_flowops_session_v13');
      localStorage.removeItem('vertex_flowops_session_v12');
      localStorage.removeItem('vertex_flowops_session_v11');
      sessionStorage.removeItem('vertex_flowops_session_v13');
    } catch(e) {}

    // Check if logged in during current browser session
    let savedSession = null;
    try {
      const sessStr = sessionStorage.getItem(this.sessionKey);
      if (sessStr) savedSession = JSON.parse(sessStr);
    } catch (e) {}

    // Always start at login screen unless user explicitly logged in during this active session
    this.isLoggedIn = forceAuthed || (savedSession ? (savedSession.isLoggedIn === true) : false);
    this.activeRoute = savedSession?.activeRoute || 'dashboard';
    this.routeHistory = savedSession?.routeHistory || ['dashboard'];
    
    // Initial prototype dataset
    this.data = JSON.parse(JSON.stringify(initialData));
    
    // Restore current active user / persona across reload if logged in
    if (this.isLoggedIn && savedSession?.currentUser) {
      const match = this.data.teamMembers.find(m => m.id === savedSession.currentUser.id || m.email === savedSession.currentUser.email);
      if (match) {
        this.data.currentUser = JSON.parse(JSON.stringify(match));
      } else {
        this.data.currentUser = savedSession.currentUser;
      }
    } else {
      this.data.currentUser = this.data.teamMembers[0];
    }
    
    // Ensure title and employee metadata are intact
    if (this.data.currentUser) {
      const match = this.data.teamMembers.find(m => m.id === this.data.currentUser.id || m.email === this.data.currentUser.email);
      if (match) {
        this.data.currentUser.title = match.title;
        this.data.currentUser.employeeId = match.employeeId || 'VTX-0842';
        this.data.currentUser.department = match.department || (match.role === 'Project Owner' ? 'Executive Production' : 'Creative Execution');
      }
    }

    this.selectedProject = null;
    this.selectedMail = null;
    this.activeChatChannel = 'conv-1';
    this.taskFilter = 'all'; // 'all', 'in-progress', 'finished', 'reworks-assigned', 'not-started'
    this.deliverableFilter = 'all'; // 'all', 'todays-delivery', 'ready-dispatch', 'dispatched'
    this.qaFilter = 'all'; // 'all', 'color', 'audio', '3d-motion', 'specs'
    this.mailPriorityFilter = 'all'; // 'all', 'critical', 'high', 'medium', 'normal'
    this.activeMailFolder = 'inbox';
    this.sidebarCollapsed = false;
    this.listeners = [];
  }

  loadData() {
    return JSON.parse(JSON.stringify(initialData));
  }

  resetToInitialState() {
    const currUser = this.data.currentUser;
    this.data = JSON.parse(JSON.stringify(initialData));
    if (currUser) {
      const match = this.data.teamMembers.find(m => m.id === currUser.id || m.email === currUser.email);
      if (match) this.data.currentUser = JSON.parse(JSON.stringify(match));
    }
    this.saveSession();
    this.notify();
    showToast('Prototype buttons & interactive states reset to initial demo stage!', 'info');
  }

  loadSession() {
    try {
      const sess = sessionStorage.getItem(this.sessionKey);
      if (sess) return JSON.parse(sess);
    } catch (e) {
      console.warn('Session read error', e);
    }
    return null;
  }

  saveSession() {
    try {
      const sess = {
        isLoggedIn: this.isLoggedIn,
        activeRoute: this.activeRoute,
        routeHistory: this.routeHistory,
        currentUser: this.data.currentUser
      };
      sessionStorage.setItem(this.sessionKey, JSON.stringify(sess));
    } catch (e) {
      console.warn('Session save error', e);
    }
  }

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    } catch (e) {
      console.warn('Storage save error', e);
    }
    this.saveSession();
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => fn(this.data));
  }

  setRoute(route, param = null) {
    if (this.activeRoute !== route) {
      this.routeHistory.push(route);
      // Keep history bounded to 30 items
      if (this.routeHistory.length > 30) this.routeHistory.shift();
    }
    this.activeRoute = route;
    if (route === 'project-detail' && param) {
      this.selectedProject = this.data.projects.find(p => p.id === param) || this.data.projects[0];
    } else if (route === 'messages') {
      const activeConv = this.data.messages.find(c => c.id === this.activeChatChannel) || this.data.messages[0];
      if (activeConv && activeConv.unread) activeConv.unread = 0;
    } else if (route === 'mail') {
      const activeMail = this.selectedMail || this.data.emails.find(e => e.folder === 'inbox');
      if (activeMail) activeMail.read = true;
    }
    this.saveSession();
    this.notify();
  }

  goBack() {
    if (this.routeHistory.length > 1) {
      this.routeHistory.pop(); // Remove current
      const prevRoute = this.routeHistory[this.routeHistory.length - 1] || 'dashboard';
      this.activeRoute = prevRoute;
    } else {
      this.activeRoute = 'dashboard';
      this.routeHistory = ['dashboard'];
    }
    this.saveSession();
    this.notify();
  }

  login(role, email) {
    const user = this.data.teamMembers.find(m => m.role === role || m.email === email) || this.data.teamMembers[0];
    this.data.currentUser = {
      id: user.id,
      name: user.name,
      role: user.role,
      title: user.title,
      email: user.email,
      avatar: user.avatar,
      employeeId: user.employeeId || 'VTX-0842',
      department: user.role === 'Project Owner' ? 'Executive Production' : 'Creative Execution',
      location: user.location || 'Studio HQ',
      status: 'Available',
      utilization: user.utilization
    };
    this.isLoggedIn = true;
    this.activeRoute = 'dashboard';
    this.routeHistory = ['dashboard'];
    this.save();
    showToast(`Welcome back, ${user.name}! Switched to ${user.role} workspace.`, 'success');
  }

  logout() {
    this.isLoggedIn = false;
    this.saveSession();
    this.notify();
    showToast('Signed out of Vertex. Returning to login screen.', 'info');
  }

  // Update schedule status
  updateScheduleStatus(schedId, newStatus, holdReason = '') {
    const sched = this.data.schedules.find(s => s.id === schedId);
    if (sched) {
      sched.status = newStatus;
      if (holdReason) sched.holdReason = holdReason;

      if (newStatus === 'On Hold') {
        this.addNotification({
          title: `• Production Block On Hold: ${sched.projectName}`,
          message: `${this.data.currentUser.name} put "${sched.title}" ON HOLD. Reason: "${holdReason || 'Needs clarification'}"`,
          type: 'calendar',
          target: 'calendar',
          targetId: sched.id,
          recipientRole: 'Project Owner',
          actionType: 'view-calendar',
          actionLabel: 'View Calendar'
        });
        this.addActivity({
          user: this.data.currentUser.name,
          avatar: this.data.currentUser.avatar,
          action: 'put production block ON HOLD',
          target: `${sched.title} (${holdReason || 'Unclear requirements'})`,
          project: sched.projectName
        });
        showToast(`Block placed ON HOLD! Project Owner notified immediately.`, 'warning');
      } else if (newStatus === 'Finished') {
        this.addNotification({
          title: `• Production Block Finished: ${sched.projectName}`,
          message: `${this.data.currentUser.name} marked "${sched.title}" as FINISHED. Ready for PO to route to QC Inspector.`,
          type: 'calendar',
          target: 'calendar',
          targetId: sched.id,
          recipientRole: 'Project Owner',
          schedId: sched.id,
          actionType: 'assign-qc',
          actionLabel: 'Assign to QC'
        });
        this.addActivity({
          user: this.data.currentUser.name,
          avatar: this.data.currentUser.avatar,
          action: 'marked production block as FINISHED',
          target: sched.title,
          project: sched.projectName
        });
        showToast(`Block marked FINISHED! Project Owner notified to assign QC.`, 'success');
      } else {
        showToast(`Schedule status updated to ${newStatus}`, 'info');
      }
      this.save();
    }
  }

  // PO Action: Route a Finished block to Quality Controller (QC)
  assignScheduleToQC(schedId, qcName = 'Marcus Vance (QC Lead)') {
    const sched = this.data.schedules.find(s => s.id === schedId);
    if (sched) {
      sched.assignedToQC = true;
      sched.qcInspector = qcName;

      // Send confirmation to PO and task alert to QC
      this.addNotification({
        title: `• Routed to QC Lead`,
        message: `Assigned "${sched.title}" (${sched.projectName}) to ${qcName} for technical QC inspection.`,
        type: 'deliverable',
        target: 'deliverables',
        recipientRole: 'Project Owner'
      });
      this.addActivity({
        user: this.data.currentUser.name,
        avatar: this.data.currentUser.avatar,
        action: 'assigned finished block to QC inspection',
        target: `${sched.title} • ${qcName}`,
        project: sched.projectName
      });
      this.save();
      showToast(`Project successfully assigned to QC (${qcName})`, 'success');
    }
  }

  // Deliverables Action: PO Dispatch Master to Client
  dispatchDeliverableToClient(delivId) {
    const deliv = this.data.deliverables.find(d => d.id === delivId);
    if (deliv) {
      deliv.dispatchStatus = 'Dispatched to Client';
      deliv.dispatchedDate = 'Today, Just now';
      
      this.addNotification({
        title: `• Deliverable Dispatched to Client`,
        message: `Project Owner dispatched "${deliv.title}" to ${deliv.clientName}. Tracking client review.`,
        type: 'deliverable',
        target: 'deliverables'
      });
      this.addActivity({
        user: this.data.currentUser.name,
        avatar: this.data.currentUser.avatar,
        action: 'dispatched QC-approved master to client',
        target: `${deliv.title} (${deliv.version})`,
        project: deliv.projectName
      });
      this.save();
      this.notify();
      showToast(`Master file sent to ${deliv.clientName} successfully!`, 'success');
    }
  }

  updateTaskStatus(taskId, newStatus) {
    const task = this.data.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = newStatus;
      if (newStatus === 'Finished') {
        task.progress = 100;
        showToast(`Task "${task.title}" marked as Finished!`, 'success');
      } else if (newStatus === 'In Progress') {
        task.progress = 50;
      } else if (newStatus === 'Reworks Assigned') {
        task.progress = 25;
      } else if (newStatus === 'Not Started') {
        task.progress = 0;
      }
      this.recalculateProjectProgress(task.projectId);
      this.addNotification({
        title: 'Task Status Updated',
        message: `${this.data.currentUser.name} updated "${task.title}" to ${newStatus}.`,
        type: 'task',
        target: 'tasks'
      });
      this.save();
    }
  }

  recalculateProjectProgress(projectId) {
    const projectTasks = this.data.tasks.filter(t => t.projectId === projectId);
    if (projectTasks.length > 0) {
      const completed = projectTasks.filter(t => t.status === 'Finished').length;
      const project = this.data.projects.find(p => p.id === projectId);
      if (project) {
        project.progress = Math.round((completed / projectTasks.length) * 100);
      }
    }
  }

  addProject(projObj) {
    const newProj = {
      id: 'proj-' + Date.now(),
      code: 'PRJ-' + Math.floor(1000 + Math.random() * 9000),
      progress: 0,
      owner: this.data.currentUser.name,
      ownerId: this.data.currentUser.id,
      ...projObj
    };
    this.data.projects.unshift(newProj);
    this.addActivity({
      user: this.data.currentUser.name,
      avatar: this.data.currentUser.avatar,
      action: 'created new project workspace',
      target: newProj.name,
      project: newProj.name
    });
    this.save();
    showToast(`Project "${newProj.name}" created!`, 'success');
  }

  sendMessage(conversationId, text, attachments = []) {
    const conv = this.data.messages.find(c => c.id === conversationId);
    if (conv) {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      conv.thread.push({
        id: 'msg-' + Date.now(),
        senderId: this.data.currentUser.id,
        senderName: this.data.currentUser.name,
        avatar: this.data.currentUser.avatar,
        time: timeStr,
        text: text,
        attachments: attachments
      });
      this.save();
      showToast('Message sent', 'info');
    }
  }

  sendEmail(emailObj) {
    const newEmail = {
      id: 'email-' + Date.now(),
      sender: this.data.currentUser.name,
      senderEmail: this.data.currentUser.email,
      date: 'Today, Just now',
      folder: 'sent',
      starred: false,
      read: true,
      ...emailObj
    };
    this.data.emails.unshift(newEmail);
    this.save();
    showToast('Client email sent successfully', 'success');
  }

  addNotification(notif) {
    this.data.notifications.unshift({
      id: 'notif-' + Date.now(),
      time: 'Just now',
      read: false,
      ...notif
    });
  }

  addActivity(activity) {
    this.data.activityTimeline.unshift({
      id: 'act-' + Date.now(),
      time: 'Just now',
      ...activity
    });
  }
}

const store = new StateStore();

// UI Toast Notification helper
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  let icon = 'fa-info-circle';
  if (type === 'success') icon = 'fa-check-circle';
  if (type === 'warning') icon = 'fa-triangle-exclamation';
  if (type === 'danger') icon = 'fa-circle-xmark';

  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 250);
  }, 3400);
}

// Modal helper
function openModal(htmlContent) {
  const overlay = document.getElementById('modal-container');
  const box = document.getElementById('modal-content');
  box.innerHTML = htmlContent;
  overlay.classList.remove('hidden');

  const closeBtn = box.querySelector('.close-modal-btn');
  if (closeBtn) {
    closeBtn.onclick = closeModal;
  }
  overlay.onclick = (e) => {
    if (e.target === overlay) closeModal();
  };
}

function closeModal() {
  const overlay = document.getElementById('modal-container');
  overlay.classList.add('hidden');
}

// Prototype helper popup dismissal tracking
let protoNoticeDismissed = localStorage.getItem('vertex_proto_notice_dismissed') === 'true';
window.dismissProtoNotice = () => {
  protoNoticeDismissed = true;
  localStorage.setItem('vertex_proto_notice_dismissed', 'true');
  const banner = document.getElementById('proto-notice-box');
  if (banner) banner.style.display = 'none';
};

function getRouteLabel(route) {
  const isOwner = store.data.currentUser.role === 'Project Owner';
  switch (route) {
    case 'dashboard': return isOwner ? 'Command Centre' : 'My Day';
    case 'calendar': return isOwner ? 'Resource Schedule' : 'My Calendar';
    case 'tasks': return isOwner ? 'Task Board' : 'My Tasks';
    case 'deliverables': return 'Deliverables';
    case 'quality-analysis': return 'Quality Analysis';
    case 'messages': return 'Teams Chat';
    case 'mail': return store.data.currentUser.role === 'Project Owner' ? 'Client Mail' : 'Mail';
    case 'team': return 'Team Roster';
    case 'settings': return 'Settings & Preferences';
    default: return 'Overview';
  }
}

// Master Render Router
function renderApp() {
  // Capture current scroll positions across all potential scrollable views before re-rendering
  const prevPageContainer = document.getElementById('page-content');
  const prevScrollTop = prevPageContainer ? prevPageContainer.scrollTop : 0;
  const prevScrollLeft = prevPageContainer ? prevPageContainer.scrollLeft : 0;
  
  // Capture inner view scrolls (e.g. mail list, mail detail, chat messages, calendar, etc.)
  const scrollMap = new Map();
  document.querySelectorAll('[id], .mail-items-container, .mail-detail-pane, .chat-messages-area, .sidebar-nav-container, .teams-cal-container').forEach(el => {
    if (el.scrollTop > 0 || el.scrollLeft > 0) {
      const key = el.id ? `#${el.id}` : (el.className ? `.${el.className.trim().split(/\s+/).join('.')}` : null);
      if (key) {
        scrollMap.set(key, { top: el.scrollTop, left: el.scrollLeft });
      }
    }
  });

  // Also capture window / document scroll just in case
  const prevWindowY = window.scrollY || document.documentElement.scrollTop;
  const prevWindowX = window.scrollX || document.documentElement.scrollLeft;

  const root = document.getElementById('app-root');
  if (!store.isLoggedIn) {
    root.innerHTML = renderLogin();
    attachLoginEvents();
    return;
  }

  const isOwner = store.data.currentUser.role === 'Project Owner';
  const otherRoleName = isOwner ? 'Production Member (Krishnakanth)' : 'Project Owner (Shalin Ruth)';
  const currentRouteName = getRouteLabel(store.activeRoute);
  const canGoBack = store.routeHistory.length > 1;

  root.innerHTML = `
    <div class="app-shell">
      ${renderSidebar()}
      <div class="app-main">
        <!-- Static Top Utility Prototype Bar (Requirement 1 - Non-intrusive Static Global Header) -->
        ${!protoNoticeDismissed ? `
          <div class="proto-static-topbar" id="proto-notice-box">
            <div class="proto-suggestion-left">
              <span class="proto-suggestion-tag"><i class="fa-solid fa-sparkles"></i> Prototype Guide</span>
              <span class="proto-text-wrap">• Log out or switch role to preview <strong>${otherRoleName}</strong> workspace.</span>
            </div>
            <div class="proto-suggestion-right">
              <button class="proto-btn-action" onclick="window.switchRoleDemo()" title="Switch Account">
                <i class="fa-solid fa-arrows-rotate"></i> Switch Workspace
              </button>
              <button class="proto-btn-action" onclick="window.logoutApp()" title="Sign Out to see login page">
                <i class="fa-solid fa-arrow-right-from-bracket"></i> Sign Out
              </button>
              <button class="proto-btn-close" onclick="window.dismissProtoNotice()" title="Dismiss banner">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          </div>
        ` : ''}

        ${renderTopBar()}

        <main class="page-container" id="page-content">
          <!-- Breadcrumbs & Professional Back Navigation (Requirement 3) -->
          <div class="nav-breadcrumbs-bar">
            ${canGoBack ? `
              <button class="btn-nav-back" onclick="window.appGoBack()" title="Go back to previous page">
                <i class="fa-solid fa-arrow-left"></i>
                <span>Back</span>
              </button>
            ` : `
              <button class="btn-nav-back" onclick="window.setAppRoute('dashboard')" title="Home Dashboard" style="opacity: 0.85;">
                <i class="fa-solid fa-house"></i>
                <span>Home</span>
              </button>
            `}
            <div class="breadcrumb-trail">
              <span class="breadcrumb-link" onclick="window.setAppRoute('dashboard')">
                <i class="fa-solid fa-shapes" style="font-size: 11px;"></i> Vertex
              </span>
              <span class="breadcrumb-sep"><i class="fa-solid fa-chevron-right"></i></span>
              <span class="breadcrumb-link" onclick="window.setAppRoute('dashboard')">
                ${isOwner ? 'Executive Ops' : 'Creative Studio'}
              </span>
              <span class="breadcrumb-sep"><i class="fa-solid fa-chevron-right"></i></span>
              <span class="breadcrumb-active">${currentRouteName}</span>
            </div>
          </div>

          ${renderCurrentRoute()}
        </main>
      </div>
    </div>
  `;
  attachGlobalEvents();

  // Restore scroll positions instantly so the page and any scrollable containers stay exactly where the user clicked
  const newPageContainer = document.getElementById('page-content');
  if (newPageContainer && (prevScrollTop > 0 || prevScrollLeft > 0)) {
    newPageContainer.scrollTop = prevScrollTop;
    newPageContainer.scrollLeft = prevScrollLeft;
  }
  if (prevWindowY > 0 || prevWindowX > 0) {
    window.scrollTo(prevWindowX, prevWindowY);
  }

  // Restore internal element scroll positions
  scrollMap.forEach((pos, selector) => {
    try {
      const el = document.querySelector(selector);
      if (el) {
        if (pos.top > 0) el.scrollTop = pos.top;
        if (pos.left > 0) el.scrollLeft = pos.left;
      }
    } catch (e) {}
  });
}

// -------------------------------------------------------------
// 1. LOGIN SCREEN COMPONENT
// -------------------------------------------------------------
function renderLogin() {
  return `
    <div class="login-wrapper">
      <div class="login-form-pane">
        <div class="login-brand-header">
          <div class="brand-icon-box"><i class="fa-solid fa-shapes"></i></div>
          <div class="brand-title-wrap">
            <h1>VERTEX <span>FLOWOPS</span></h1>
            <p>Production Operating System</p>
          </div>
        </div>

        <div class="login-intro">
          <h2>Sign in to your workspace</h2>
          <p>Select your user profile to explore customized production flows and enterprise tools.</p>
        </div>

        <div class="role-select-label">Select Persona / Role Experience:</div>
        <div class="role-switcher-grid">
          <button type="button" class="role-select-card active" id="btn-select-owner" data-role="Project Owner">
            <div class="role-badge-icon"><i class="fa-solid fa-crown"></i></div>
            <div class="role-info-text">
              <strong>SHALIN RUTH (PO)</strong>
              <span>Executive Producer • Task Board, Resource Scheduler, Client Deliverables & QC Dispatch</span>
            </div>
          </button>
          <button type="button" class="role-select-card" id="btn-select-member" data-role="Production Member">
            <div class="role-badge-icon"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
            <div class="role-info-text">
              <strong>KRISHNAKANTH (Member)</strong>
              <span>Lead Motion Designer • My Tasks, Day Calendar (Finished/On-Hold), Mail & QC Reworks</span>
            </div>
          </button>
        </div>

        <form id="auth-form" onsubmit="event.preventDefault();">
          <div class="form-group">
            <label>Work Email</label>
            <div class="input-field-wrapper">
              <i class="fa-solid fa-envelope"></i>
              <input type="email" id="auth-email" value="owner@vertex.com" required placeholder="name@vertex.com" />
            </div>
          </div>

          <div class="form-group">
            <label>Password</label>
            <div class="input-field-wrapper">
              <i class="fa-solid fa-lock"></i>
              <input type="password" id="auth-password" value="demo123" required placeholder="Password" />
            </div>
          </div>

          <div class="form-extra-row">
            <label class="checkbox-label">
              <input type="checkbox" id="auth-remember" checked /> Remember session
            </label>
            <span class="forgot-link" style="color: #64748B; font-size: 12px;"><i class="fa-solid fa-circle-info"></i> Demo Pass: <code>demo123</code></span>
          </div>

          <button type="submit" class="btn-primary-auth" id="btn-submit-login">
            <span>Sign In to Vertex</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </form>

        <div class="demo-credentials-footer">
          <p><strong><i class="fa-solid fa-lightbulb" style="color:#F79009;"></i> Interactive Quick-Access:</strong></p>
          <p>• Click <strong>[ SHALIN RUTH (PO) ]</strong> to auto-fill Project Owner credentials & login.</p>
          <p>• Click <strong>[ KRISHNAKANTH ]</strong> to auto-fill Lead Motion Designer credentials, then click <strong>Sign In</strong>.</p>
        </div>
      </div>

      <!-- Right Hero Pane -->
      <div class="login-hero-pane">
        <div class="login-hero-glow"></div>
        <div class="login-hero-header">
          <div class="hero-tag"><i class="fa-solid fa-bolt"></i> One Unified Operating System</div>
          <h2>Unify Teams, Smartsheet & Outlook into one OS.</h2>
          <p>End-to-end studio workflow: PO Schedule Allocation • Production Member Status Updates • QC Technical Inspection • Deliverables Dispatch to Clients.</p>
        </div>

        <div class="hero-mock-stack">
          <div class="mock-stack-item">
            <div class="stack-left">
              <div class="stack-dot green"></div>
              <div class="stack-info">
                <strong>1. Task & Calendar Operations</strong>
                <span>Assign tasks, resource schedule, real-time status updates & hold notes</span>
              </div>
            </div>
            <span class="status-badge available">Step 1</span>
          </div>
          <div class="mock-stack-item">
            <div class="stack-left">
              <div class="stack-dot blue"></div>
              <div class="stack-info">
                <strong>2. Deliverables & Client Dispatch Hub</strong>
                <span>Send QC-approved masters to clients with automated deadline & dispatch tracking</span>
              </div>
            </div>
            <span class="status-badge in-prod">Step 2</span>
          </div>
          <div class="mock-stack-item">
            <div class="stack-left">
              <div class="stack-dot purple"></div>
              <div class="stack-info">
                <strong>3. Quality Analysis & Reworks Roster</strong>
                <span>Week-wise pass rates, QC categories, and direct rework assignment back to team</span>
              </div>
            </div>
            <span class="status-badge busy">Step 3</span>
          </div>
        </div>

        <div class="hero-footer-stats">
          <div class="stat-block">
            <strong>100%</strong>
            <span>Live Interactive System</span>
          </div>
          <div class="stat-block">
            <strong>Deliverables</strong>
            <span>Client Dispatch Suite</span>
          </div>
          <div class="stat-block">
            <strong>Quality Hub</strong>
            <span>Weekly Trends & Reworks</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function attachLoginEvents() {
  let selectedRole = 'Project Owner';
  const ownerBtn = document.getElementById('btn-select-owner');
  const memberBtn = document.getElementById('btn-select-member');
  const emailInput = document.getElementById('auth-email');
  const passwordInput = document.getElementById('auth-password');
  const authForm = document.getElementById('auth-form');

  if (ownerBtn && memberBtn && emailInput && passwordInput && authForm) {
    ownerBtn.onclick = () => {
      selectedRole = 'Project Owner';
      ownerBtn.classList.add('active');
      memberBtn.classList.remove('active');
      emailInput.value = 'owner@vertex.com';
      passwordInput.value = 'demo123';
      showToast('Authenticating Project Owner (Shalin Ruth)...', 'info');
      setTimeout(() => {
        store.login('Project Owner', 'owner@vertex.com');
      }, 300);
    };

    memberBtn.onclick = () => {
      selectedRole = 'Production Member';
      memberBtn.classList.add('active');
      ownerBtn.classList.remove('active');
      emailInput.value = 'member@vertex.com';
      passwordInput.value = 'demo123';
      showToast('Credentials filled for Krishnakanth. Click Sign In to enter.', 'info');
    };

    authForm.onsubmit = () => {
      store.login(selectedRole, emailInput.value);
    };
  }
}

// -------------------------------------------------------------
// 2. SHELL NAVIGATION & TOPBAR
// -------------------------------------------------------------
function renderSidebar() {
  const isOwner = store.data.currentUser.role === 'Project Owner';
  const unreadMails = store.data.emails.filter(e => !e.read).length;
  const unreadMessages = store.data.messages.reduce((acc, c) => acc + (c.unread || 0), 0);
  const readyDeliverables = store.data.deliverables.filter(d => d.dispatchStatus === 'Ready for Client Dispatch').length;

  return `
    <aside class="app-sidebar ${store.sidebarCollapsed ? 'collapsed' : ''}">
      <div>
        <div class="sidebar-header">
          <div class="sidebar-logo-group" onclick="window.setAppRoute('dashboard')" style="cursor:pointer;">
            <div class="sidebar-logo-icon"><i class="fa-solid fa-shapes"></i></div>
            <div class="sidebar-logo-text">VERTEX</div>
          </div>
          <button class="sidebar-collapse-btn" id="btn-toggle-sidebar" title="Toggle Sidebar">
            <i class="fa-solid ${store.sidebarCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}"></i>
          </button>
        </div>

        <div class="sidebar-nav-container">
          <div class="nav-section-title">Core Modules</div>
          
          <!-- My Day (Member) or Command Centre (PO) -->
          <div class="nav-item ${store.activeRoute === 'dashboard' ? 'active' : ''}" onclick="window.setAppRoute('dashboard')">
            <div class="nav-item-left"><i class="fa-solid fa-chart-pie"></i> <span class="nav-item-title">${isOwner ? 'Command Centre' : 'My Day'}</span></div>
          </div>

          <!-- My Calendar (Member) or Resource Schedule (PO) -->
          <div class="nav-item ${store.activeRoute === 'calendar' ? 'active' : ''}" onclick="window.setAppRoute('calendar')">
            <div class="nav-item-left"><i class="fa-solid fa-calendar-days"></i> <span class="nav-item-title">${isOwner ? 'Resource Schedule' : 'My Calendar'}</span></div>
          </div>

          <!-- 1) Task Board (Complete project & task assignment overview for PO) / My Tasks (Member) -->
          <div class="nav-item ${store.activeRoute === 'tasks' ? 'active' : ''}" onclick="window.setAppRoute('tasks')">
            <div class="nav-item-left"><i class="fa-solid fa-list-check"></i> <span class="nav-item-title">${isOwner ? 'Task Board' : 'My Tasks'}</span></div>
            <span class="nav-badge">${isOwner ? store.data.tasks.length : store.data.tasks.filter(t => t.assigneeId === store.data.currentUser.id).length}</span>
          </div>

          <!-- 2) Deliverables: Where PO sends projects to clients AFTER approved by QC (PO ONLY) -->
          ${isOwner ? `
            <div class="nav-item ${store.activeRoute === 'deliverables' ? 'active' : ''}" onclick="window.setAppRoute('deliverables')">
              <div class="nav-item-left"><i class="fa-solid fa-box-archive"></i> <span class="nav-item-title">Deliverables</span></div>
              ${readyDeliverables > 0 ? `<span class="nav-badge accent">${readyDeliverables}</span>` : ''}
            </div>
          ` : ''}

          <!-- 3) Quality Analysis: Overview of who gets feedbacks & reworks with week-wise & category analysis (PO ONLY) -->
          ${isOwner ? `
            <div class="nav-item ${store.activeRoute === 'quality-analysis' ? 'active' : ''}" onclick="window.setAppRoute('quality-analysis')">
              <div class="nav-item-left"><i class="fa-solid fa-chart-line"></i> <span class="nav-item-title">Quality Analysis</span></div>
            </div>
          ` : ''}

          <div class="nav-section-title" style="margin-top: 14px;">Communications</div>

          <div class="nav-item ${store.activeRoute === 'messages' ? 'active' : ''}" onclick="window.setAppRoute('messages')">
            <div class="nav-item-left"><i class="fa-solid fa-comments"></i> <span class="nav-item-title">Teams Chat</span></div>
            ${unreadMessages > 0 ? `<span class="nav-badge accent">${unreadMessages}</span>` : ''}
          </div>

          <div class="nav-item ${store.activeRoute === 'mail' ? 'active' : ''}" onclick="window.setAppRoute('mail')">
            <div class="nav-item-left"><i class="fa-solid fa-envelope"></i> <span class="nav-item-title">${isOwner ? 'Client Mail' : 'Mail'}</span></div>
            ${unreadMails > 0 ? `<span class="nav-badge accent">${unreadMails}</span>` : ''}
          </div>

          ${isOwner ? `
            <div class="nav-section-title" style="margin-top: 14px;">Team</div>
            
            <div class="nav-item ${store.activeRoute === 'team' ? 'active' : ''}" onclick="window.setAppRoute('team')">
              <div class="nav-item-left"><i class="fa-solid fa-users"></i> <span class="nav-item-title">Team Roster</span></div>
            </div>
          ` : ''}

          <div class="nav-section-title" style="margin-top: 14px;">System</div>

          <div class="nav-item ${store.activeRoute === 'settings' ? 'active' : ''}" onclick="window.setAppRoute('settings')">
            <div class="nav-item-left"><i class="fa-solid fa-sliders"></i> <span class="nav-item-title">Settings</span></div>
          </div>
        </div>
      </div>

      <div class="sidebar-footer">
        <div class="sidebar-user-card" id="btn-sidebar-user" onclick="window.toggleBottomProfileMenu(event)" title="Click to view employee profile & settings">
          <div class="sidebar-avatar-wrap">
            <img src="${store.data.currentUser.avatar}" alt="Avatar" class="sidebar-avatar" />
            <div class="status-dot-avatar"></div>
          </div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">${store.data.currentUser.name}</div>
            <div class="sidebar-user-role">${store.data.currentUser.role}</div>
          </div>
          <span class="role-tag-pill ${isOwner ? '' : 'member'} sidebar-role-badge">${isOwner ? 'PO' : 'PROD'}</span>
        </div>

        <!-- Bottom-Left Employee Profile Popup Modal (Requirement 4) -->
        <div id="sidebar-profile-drawer" class="sidebar-profile-popup hidden" onclick="event.stopPropagation();">
          <div class="profile-popup-cover"></div>
          <div class="profile-popup-header">
            <div class="profile-popup-avatar-wrap">
              <img src="${store.data.currentUser.avatar}" alt="${store.data.currentUser.name}" class="profile-popup-avatar" />
              <div class="profile-popup-status-dot"></div>
            </div>
            <div class="profile-popup-name">
              <span>${store.data.currentUser.name}</span>
              <span class="role-tag-pill ${isOwner ? '' : 'member'}" style="font-size: 11px;">${store.data.currentUser.role}</span>
            </div>
            <div class="profile-popup-title">${store.data.currentUser.title || (isOwner ? 'Executive Producer' : 'Lead Motion Designer')}</div>
          </div>

          <div class="profile-popup-body">
            <div class="profile-detail-field">
              <span class="profile-detail-label"><i class="fa-solid fa-id-card"></i> Employee ID</span>
              <span class="profile-detail-value">${store.data.currentUser.employeeId || 'VTX-0842'}</span>
            </div>
            <div class="profile-detail-field">
              <span class="profile-detail-label"><i class="fa-solid fa-envelope"></i> Work Email</span>
              <span class="profile-detail-value" style="font-family: inherit; font-size: 11.5px;">${store.data.currentUser.email}</span>
            </div>
            <div class="profile-detail-field">
              <span class="profile-detail-label"><i class="fa-solid fa-building-user"></i> Department</span>
              <span class="profile-detail-value" style="font-family: inherit; font-size: 11.5px;">${store.data.currentUser.department || 'Production'}</span>
            </div>
            <div class="profile-detail-field">
              <span class="profile-detail-label"><i class="fa-solid fa-location-dot"></i> Location</span>
              <span class="profile-detail-value" style="font-family: inherit; font-size: 11.5px;">${store.data.currentUser.location || 'Studio HQ'}</span>
            </div>
            <div class="profile-detail-field">
              <span class="profile-detail-label"><i class="fa-solid fa-chart-pie"></i> Workload Utilization</span>
              <span class="profile-detail-value" style="color: #12B76A;">${store.data.currentUser.utilization}% Allocated</span>
            </div>
          </div>

          <div class="profile-popup-actions">
            <div class="profile-action-item" onclick="window.switchRoleDemo(); window.toggleBottomProfileMenu();">
              <i class="fa-solid fa-arrows-rotate" style="color: #356AE6;"></i> Switch to ${isOwner ? 'Krishnakanth (PROD)' : 'Shalin Ruth (PO)'}
            </div>
            <div class="profile-action-item" onclick="window.setAppRoute('settings'); window.toggleBottomProfileMenu();">
              <i class="fa-solid fa-gear"></i> Preferences & Settings
            </div>
            <div class="profile-action-item logout" onclick="window.logoutApp()">
              <i class="fa-solid fa-arrow-right-from-bracket"></i> Sign Out
            </div>
          </div>
        </div>
      </div>
    </aside>
  `;
}

function renderTopBar() {
  const isOwner = store.data.currentUser.role === 'Project Owner';
  const currentUserId = store.data.currentUser.id;

  // Filter notifications role-wise: PO sees PO alerts & all studio actions; Member receives direct task & schedule assignments
  const userNotifs = store.data.notifications.filter(n => {
    if (isOwner) {
      // PO sees all PO alerts, general updates, and member status reports
      return n.recipientRole === 'Project Owner' || (!n.recipientId && !n.recipientRole) || n.recipientId === currentUserId;
    } else {
      // Production member receives personal task assignments, scheduled blocks, rework alerts, and broadcast announcements
      return n.recipientId === currentUserId || 
             n.assigneeId === currentUserId || 
             (n.type === 'task' && n.assigneeId === currentUserId) ||
             (n.type === 'calendar' && n.recipientId === currentUserId) ||
             n.recipientRole === 'Production Member' ||
             n.recipientRole === 'all';
    }
  });

  const unreadNotifs = userNotifs.filter(n => !n.read).length;

  return `
    <header class="top-bar">
      <!-- Global Search -->
      <div class="top-search-box">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="text" id="global-search-input" class="top-search-input" placeholder="Search tasks, deliverables, feedback, client mail, people..." autocomplete="off" />
        <span class="search-shortcut-hint">•</span>
        <div id="search-results-box" class="search-results-dropdown hidden"></div>
      </div>

      <!-- Quick Actions (Top right avatar removed per requirement 4) -->
      <div class="top-actions-group">
        <button class="btn-quick-add" id="btn-top-quick-add">
          <i class="fa-solid fa-plus"></i>
          <span>${isOwner ? 'Quick Action' : 'Action'}</span>
        </button>

        <div style="position: relative;">
          <button class="icon-btn" id="btn-top-notifs" title="Notifications">
            <i class="fa-regular fa-bell"></i>
            ${unreadNotifs > 0 ? `<div class="unread-badge-dot"></div>` : ''}
          </button>
          <div id="notif-menu-dropdown" class="notif-dropdown hidden">
            <div class="notif-dropdown-header">
              <h3>Notifications (${unreadNotifs})</h3>
              <button class="forgot-link" style="font-size: 12px;" onclick="window.markAllNotifsRead()">Mark all read</button>
            </div>
            <div class="notif-dropdown-body">
              ${userNotifs.length === 0 ? `
                <div style="text-align: center; padding: 30px 14px; color: #94A3B8; font-size: 12.5px;">
                  <i class="fa-regular fa-bell-slash" style="font-size: 24px; margin-bottom: 8px; opacity: 0.6;"></i>
                  <p>No active notifications for your workspace.</p>
                </div>
              ` : userNotifs.map(n => `
                <div class="notif-item ${n.read ? '' : 'unread'}" onclick="window.handleNotifClick('${n.id}')">
                  <div class="notif-icon-circle"><i class="fa-solid ${getNotifIcon(n.type)}"></i></div>
                  <div class="notif-content">
                    <strong>${n.title}</strong>
                    <p>${n.message}</p>
                    
                    ${isOwner && n.schedId && !n.qcAssigned ? `
                      <div style="margin-top: 8px;" onclick="event.stopPropagation();">
                        <button class="btn-primary" style="padding: 4px 10px; font-size: 11px; background: #7A5AF8; border-radius: 6px;" onclick="window.quickAssignQCFromNotif('${n.id}', '${n.schedId}')">
                          <i class="fa-solid fa-shield-halved"></i> Assign to QC
                        </button>
                      </div>
                    ` : ''}

                    <span>${n.time}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </header>
  `;
}

function getNotifIcon(type) {
  if (type === 'deliverable') return 'fa-box-archive';
  if (type === 'mail') return 'fa-envelope';
  if (type === 'task') return 'fa-list-check';
  if (type === 'calendar') return 'fa-calendar-check';
  return 'fa-bell';
}

// -------------------------------------------------------------
// 3. ROUTE CONTROLLERS & VIEW BUILDERS
// -------------------------------------------------------------
function renderCurrentRoute() {
  const isOwner = store.data.currentUser.role === 'Project Owner';

  switch (store.activeRoute) {
    case 'dashboard':
      return isOwner ? renderOwnerDashboard() : renderMemberDashboard();
    case 'calendar':
      return renderCalendarView();
    case 'tasks':
      return renderTasksView();
    case 'deliverables':
      return isOwner ? renderDeliverablesView() : renderMemberDashboard();
    case 'quality-analysis':
      return isOwner ? renderQualityAnalysisView() : renderMemberDashboard();
    case 'messages':
      return renderMessagesView();
    case 'mail':
      return renderMailView();
    case 'team':
      return isOwner ? renderTeamRosterView() : renderMemberDashboard();
    case 'settings':
      return renderSettingsView();
    default:
      return isOwner ? renderOwnerDashboard() : renderMemberDashboard();
  }
}

// -------------------------------------------------------------
// 4. PROJECT OWNER COMMAND CENTRE
// -------------------------------------------------------------
function renderOwnerDashboard() {
  const totalTasks = store.data.tasks.length;
  const inProgressTasks = store.data.tasks.filter(t => t.status === 'In Progress').length;
  const todaysDeliveries = store.data.deliverables.filter(d => d.isTodaysDelivery).length;
  const readyToDispatch = store.data.deliverables.filter(d => d.dispatchStatus === 'Ready for Client Dispatch').length;
  const onHoldBlocks = store.data.schedules.filter(s => s.status === 'On Hold').length;

  return `
    <div class="page-header-row">
      <div class="page-heading">
        <h1>Command Centre</h1>
        <p>Good morning, ${store.data.currentUser.name}. Track team schedules, client deliverables, and overall production progress.</p>
      </div>
      <div class="header-action-btns">
        <button class="btn-secondary" onclick="window.setAppRoute('calendar')"><i class="fa-regular fa-calendar"></i> Resource Schedule</button>
        <button class="btn-primary" onclick="window.openCreateTaskModal()"><i class="fa-solid fa-plus"></i> Assign Task</button>
      </div>
    </div>

    <!-- 5 Summary KPI Cards -->
    <div class="metrics-grid-5">
      <div class="metric-card" onclick="window.setAppRoute('tasks')" style="cursor: pointer;">
        <div class="metric-card-top">
          <span class="metric-label">Active Task Board</span>
          <div class="metric-icon-box blue"><i class="fa-solid fa-list-check"></i></div>
        </div>
        <div class="metric-val">${totalTasks}</div>
        <div class="metric-trend up"><i class="fa-solid fa-spinner"></i> ${inProgressTasks} in active progress</div>
      </div>

      <div class="metric-card" onclick="window.setAppRoute('deliverables')" style="cursor: pointer;">
        <div class="metric-card-top">
          <span class="metric-label">Today's Delivery</span>
          <div class="metric-icon-box orange"><i class="fa-solid fa-truck-fast"></i></div>
        </div>
        <div class="metric-val">${todaysDeliveries}</div>
        <div class="metric-trend alert"><i class="fa-regular fa-clock"></i> Client SLA Today</div>
      </div>

      <div class="metric-card" onclick="window.setAppRoute('deliverables')" style="cursor: pointer;">
        <div class="metric-card-top">
          <span class="metric-label">Ready for Client Dispatch</span>
          <div class="metric-icon-box green"><i class="fa-solid fa-box-archive"></i></div>
        </div>
        <div class="metric-val">${readyToDispatch}</div>
        <div class="metric-trend up"><i class="fa-solid fa-shield-check"></i> 100% Approved by QC</div>
      </div>

      <div class="metric-card" onclick="window.setAppRoute('quality-analysis')" style="cursor: pointer;">
        <div class="metric-card-top">
          <span class="metric-label">QC Pass Rate</span>
          <div class="metric-icon-box purple"><i class="fa-solid fa-chart-line"></i></div>
        </div>
        <div class="metric-val">87.4%</div>
        <div class="metric-trend up"><i class="fa-solid fa-arrow-trend-up"></i> +4.2% this week</div>
      </div>

      <div class="metric-card" onclick="window.setAppRoute('calendar')" style="cursor: pointer;">
        <div class="metric-card-top">
          <span class="metric-label">Blocks On Hold</span>
          <div class="metric-icon-box red"><i class="fa-solid fa-triangle-exclamation"></i></div>
        </div>
        <div class="metric-val">${onHoldBlocks}</div>
        <div class="metric-trend ${onHoldBlocks > 0 ? 'alert' : ''}"><i class="fa-solid fa-circle-exclamation"></i> Action required</div>
      </div>
    </div>

    <!-- Split Section: Today's Schedule & Deliverables Priority -->
    <div class="dashboard-split-layout">
      <!-- Left: Scheduled Production Blocks -->
      <div class="section-panel">
        <div class="panel-header">
          <div class="panel-title-group">
            <h3>Today's Production Schedule</h3>
            <p>Saturday, 5 September   Real-time crew blocks</p>
          </div>
          <button class="btn-secondary" style="font-size: 12px;" onclick="window.openScheduleModal()">+ Block Slot</button>
        </div>
        <div class="panel-body">
          <div class="agenda-list">
            ${store.data.schedules.slice(0, 4).map(s => `
              <div class="agenda-item" onclick="window.openScheduleDetail('${s.id}')">
                <div class="agenda-time-box">${s.startTime} - ${s.endTime}</div>
                <div class="agenda-content">
                  <div style="display: flex; align-items: center; justify-content: space-between;">
                    <h4>${s.title}</h4>
                    <span class="status-badge ${s.status === 'Finished' ? 'available' : s.status === 'On Hold' ? 'busy' : 'in-prod'}">${s.status}</span>
                  </div>
                  <p><i class="fa-solid fa-layer-group"></i> ${s.projectName} • <strong>${s.userName}</strong> ${s.holdReason ? `<span style="color:#F04438; font-weight:600;">(Hold: ${s.holdReason})</span>` : ''}</p>
                </div>
                ${s.status === 'Finished' && !s.assignedToQC ? `
                  <button class="btn-primary" style="padding: 4px 8px; font-size: 11px; background:#7A5AF8;" onclick="event.stopPropagation(); window.openAssignQCModal('${s.id}')">
                    <i class="fa-solid fa-shield-halved"></i> Assign QC
                  </button>
                ` : s.assignedToQC ? `
                  <span class="pw-tag" style="background:#F4EBFF; color:#7A5AF8; font-size:11px;">QC: ${s.qcInspector}</span>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Right: Deliverables Client Dispatch Queue -->
      <div class="section-panel">
        <div class="panel-header">
          <div class="panel-title-group">
            <h3>QC Approved Deliverables for Clients</h3>
            <p>Ready for executive dispatch</p>
          </div>
          <button class="btn-secondary" style="font-size: 12px;" onclick="window.setAppRoute('deliverables')">View Hub</button>
        </div>
        <div class="panel-body">
          <div class="roster-list">
            ${store.data.deliverables.slice(0, 3).map(d => `
              <div class="roster-item" style="padding: 12px; cursor: default;">
                <div style="flex: 1;">
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
                    <strong style="font-size: 13.5px;">${d.title}</strong>
                    <span class="agenda-tag ${d.isTodaysDelivery ? 'review' : 'prod'}">${d.isTodaysDelivery ? "Today's Delivery" : 'Upcoming'}</span>
                  </div>
                  <div style="font-size: 12px; color: #64748B; margin-bottom: 8px;">
                    Client: <strong>${d.clientName}</strong> • QC Status: <strong style="color: #12B76A;">${d.qcApprovalStatus}</strong>
                  </div>
                  <div style="display: flex; align-items: center; justify-content: space-between;">
                    <span style="font-size: 11.5px; color: #94A3B8;">Client Deadline: ${d.clientDeadline}</span>
                    ${d.dispatchStatus === 'Ready for Client Dispatch' ? `
                      <button class="btn-primary" style="padding: 3px 10px; font-size: 11.5px; background: #12B76A;" onclick="window.dispatchDeliverable('${d.id}')">
                        <i class="fa-solid fa-paper-plane"></i> Dispatch to Client
                      </button>
                    ` : `
                      <span class="status-badge available" style="font-size: 11px;"><i class="fa-solid fa-check"></i> ${d.dispatchStatus}</span>
                    `}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 5. PRODUCTION MEMBER DASHBOARD ("MY DAY")
// -------------------------------------------------------------
function renderMemberDashboard() {
  const currentUserId = store.data.currentUser.id;
  const mySchedules = store.data.schedules.filter(s => s.userId === currentUserId);
  const myTasks = store.data.tasks.filter(t => t.assigneeId === currentUserId);

  return `
    <div class="page-header-row">
      <div class="page-heading">
        <h1>My   Production Execution</h1>
        <p>Good morning, ${store.data.currentUser.name}. Focus on your scheduled production blocks and assigned workstreams.</p>
      </div>
      <div class="header-action-btns">
        <button class="btn-secondary" onclick="window.setAppRoute('calendar')"><i class="fa-regular fa-calendar"></i> My Calendar</button>
        <button class="btn-secondary" onclick="window.openRescheduleRequestModal()"><i class="fa-regular fa-paper-plane"></i> Request Reschedule</button>
      </div>
    </div>

    <!-- Member KPI Counters -->
    <div class="metrics-grid-4">
      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">Scheduled Blocks Today</span>
          <div class="metric-icon-box blue"><i class="fa-solid fa-clock"></i></div>
        </div>
        <div class="metric-val">${mySchedules.length}</div>
        <div class="metric-trend up">Assigned by Shalin Ruth (PO)</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">In Progress</span>
          <div class="metric-icon-box orange"><i class="fa-solid fa-spinner"></i></div>
        </div>
        <div class="metric-val">${myTasks.filter(t => t.status === 'In Progress').length}</div>
        <div class="metric-trend">Active execution</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">Reworks Assigned</span>
          <div class="metric-icon-box red"><i class="fa-solid fa-rotate-left"></i></div>
        </div>
        <div class="metric-val">${myTasks.filter(t => t.status === 'Reworks Assigned').length}</div>
        <div class="metric-trend alert">QC Compliance Notes</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">Finished Tasks</span>
          <div class="metric-icon-box green"><i class="fa-solid fa-check"></i></div>
        </div>
        <div class="metric-val">${myTasks.filter(t => t.status === 'Finished').length}</div>
        <div class="metric-trend up">Verified milestone passes</div>
      </div>
    </div>

    <!-- Member Schedule Timeline & Tasks -->
    <div class="dashboard-split-layout">
      <!-- Left: Scheduled Blocks with Finished / On Hold Controls -->
      <div class="section-panel">
        <div class="panel-header">
          <div class="panel-title-group">
            <h3>My Scheduled Production Blocks</h3>
            <p>Blocked by Project Owner. Mark Finished or On Hold.</p>
          </div>
          <button class="btn-secondary" style="font-size: 12px;" onclick="window.setAppRoute('calendar')">Open Calendar</button>
        </div>
        <div class="panel-body">
          <div class="agenda-list">
            ${mySchedules.map(s => `
              <div class="agenda-item" style="cursor: default;">
                <div class="agenda-time-box">${s.startTime} - ${s.endTime}</div>
                <div class="agenda-content">
                  <div style="display: flex; align-items: center; justify-content: space-between;">
                    <h4>${s.title}</h4>
                    <span class="status-badge ${s.status === 'Finished' ? 'available' : s.status === 'On Hold' ? 'busy' : 'in-prod'}">${s.status}</span>
                  </div>
                  <p><i class="fa-solid fa-layer-group"></i> ${s.projectName} • ${s.description}</p>
                  ${s.status === 'On Hold' ? `<div style="color:#F04438; font-size:12px; margin-top:4px;"><strong>Hold Reason:</strong> ${s.holdReason || 'Awaiting assets / information'}</div>` : ''}
                  
                  <!-- Member Status Actions -->
                  <div style="display: flex; gap: 8px; margin-top: 10px;">
                    <button class="btn-primary" style="padding: 4px 10px; font-size: 11.5px; background: #12B76A;" onclick="window.setMemberScheduleStatus('${s.id}', 'Finished')">
                      <i class="fa-solid fa-check"></i> Mark Finished
                    </button>
                    <button class="btn-secondary" style="padding: 4px 10px; font-size: 11.5px; color: #F79009;" onclick="window.openHoldReasonModal('${s.id}')">
                      <i class="fa-solid fa-hand"></i> Put On Hold
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Right: Actionable Tasks -->
      <div class="section-panel">
        <div class="panel-header">
          <div class="panel-title-group">
            <h3>My Assigned Tasks</h3>
            <p>Click status button to cycle progress</p>
          </div>
          <button class="btn-secondary" style="font-size: 12px;" onclick="window.setAppRoute('tasks')">All My Tasks</button>
        </div>
        <div class="panel-body">
          <div class="roster-list">
            ${myTasks.map(t => `
              <div class="roster-item" style="padding: 12px;">
                <div style="flex: 1;">
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
                    <strong style="font-size: 13.5px;">${t.title}</strong>
                    <span class="agenda-tag ${t.status === 'Reworks Assigned' ? 'review' : t.status === 'Finished' ? 'prod' : 'client'}">${t.status}</span>
                  </div>
                  <div style="font-size: 12px; color: #64748B; margin-bottom: 8px;">${t.projectName} • Due: ${t.dueDate}</div>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <button class="btn-secondary" style="padding: 3px 8px; font-size: 11px;" onclick="window.toggleTaskStatus('${t.id}')">
                      ${t.status === 'Finished' ? '<i class="fa-solid fa-check" style="color:#12B76A;"></i> Finished' : t.status === 'In Progress' ? '<i class="fa-solid fa-spinner" style="color:#356AE6;"></i> In Progress' : t.status === 'Reworks Assigned' ? '<i class="fa-solid fa-rotate-left" style="color:#F79009;"></i> Reworks Assigned' : '<i class="fa-regular fa-circle"></i> Not Started'}
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 6. CALENDAR RESOURCE SCHEDULER & WORK BLOCKING (WEEKLY TIMELINE)
// -------------------------------------------------------------
function renderCalendarView() {
  const isOwner = store.data.currentUser.role === 'Project Owner';
  const currentMember = store.data.currentUser;

  const days = [
    { key: 'Monday', name: 'Mon', date: 'Sep 1', fullDate: '2026-09-01' },
    { key: 'Tuesday', name: 'Tue', date: 'Sep 2', fullDate: '2026-09-02' },
    { key: 'Wednesday', name: 'Wed', date: 'Sep 3', fullDate: '2026-09-03' },
    { key: 'Thursday', name: 'Thu', date: 'Sep 4', fullDate: '2026-09-04' },
    { key: 'Friday', name: 'Fri (Today)', date: 'Sep 5', fullDate: '2026-09-05', current: true }
  ];

  const timeSlots = [
    { label: '09:00 AM', time: '09:00' },
    { label: '10:00 AM', time: '10:00' },
    { label: '11:00 AM', time: '11:00' },
    { label: '12:00 PM', time: '12:00' },
    { label: '01:00 PM', time: '13:00' },
    { label: '02:00 PM', time: '14:00' },
    { label: '03:00 PM', time: '15:00' },
    { label: '04:00 PM', time: '16:00' },
    { label: '05:00 PM', time: '17:00' }
  ];

  // If PO, show selected member filter or current active member
  const membersToDisplay = isOwner ? store.data.teamMembers.slice(1) : store.data.teamMembers.filter(m => m.id === currentMember.id);
  const activeFocusMember = isOwner ? (store.calendarSelectedMember ? store.data.teamMembers.find(m => m.id === store.calendarSelectedMember) || membersToDisplay[0] : membersToDisplay[0]) : currentMember;

  const memberSchedules = store.data.schedules.filter(s => s.userId === activeFocusMember.id);

  // Status counters for active member
  const finishedCount = memberSchedules.filter(s => s.status === 'Finished').length;
  const inProgCount = memberSchedules.filter(s => s.status === 'In Progress').length;
  const holdCount = memberSchedules.filter(s => s.status === 'On Hold').length;
  const scheduledCount = memberSchedules.filter(s => s.status === 'Scheduled').length;

  return `
    <div class="page-header-row" style="margin-bottom: 0;">
      <div class="page-heading">
        <div style="display:flex; align-items:center; gap:10px;">
          <h1>${isOwner ? 'Crew Work Blocking & Calendar Planner' : 'My Production Calendar'}</h1>
          <span class="status-badge available" style="font-size:11px; padding:3px 8px; border-radius:12px;">
            <i class="fa-solid fa-calendar-week"></i> Weekly Timeline
          </span>
        </div>
        <p>${isOwner ? 'Allocate and manage weekly production blocks for crew members. Review milestones, verify holds, and route finished tasks to QC.' : 'Your scheduled weekly work blocks from Monday to Friday. Click any block to update status (Finished, On Hold, In Progress) and notify the Project Owner.'}</p>
      </div>
      <div class="header-action-btns">
        ${isOwner ? `
          <button class="btn-primary" onclick="window.openScheduleModalForMember('${activeFocusMember.id}', '${activeFocusMember.name}')">
            <i class="fa-solid fa-plus"></i> Block Slot for ${activeFocusMember.name.split(' ')[0]}
          </button>
        ` : `
          <button class="btn-secondary" onclick="window.openRescheduleRequestModal()">
            <i class="fa-regular fa-paper-plane"></i> Request Reschedule
          </button>
        `}
      </div>
    </div>

    <!-- Top Compact Crew Profile & Weekly Stats Strip -->
    <div class="cal-member-summary-strip">
      <div class="cal-member-profile-left">
        <img src="${activeFocusMember.avatar}" class="cal-member-avatar-compact" />
        <div>
          <div style="display:flex; align-items:center; gap:8px;">
            <strong style="font-size:14.5px; color:#0F172A;">${activeFocusMember.name}</strong>
            <span class="pw-tag" style="font-size:11px; padding:2px 7px;">${activeFocusMember.title || (activeFocusMember.role === 'Project Owner' ? 'Executive Producer' : 'Lead Motion Designer')}</span>
            <span class="status-badge available" style="font-size:10.5px;"><i class="fa-solid fa-circle" style="font-size:7px; margin-right:4px;"></i> Active</span>
          </div>
          <div style="font-size:12px; color:#64748B; margin-top:2px;">
            <i class="fa-solid fa-briefcase" style="font-size:11px; margin-right:4px;"></i> Allocation: <strong>${activeFocusMember.utilization}%</strong> • Studio: HQ (Floor 3)
          </div>
        </div>
      </div>

      <!-- If PO, allow switching between crew members easily -->
      ${isOwner ? `
        <div class="cal-member-switch-tabs">
          <span style="font-size:11.5px; font-weight:700; color:#64748B; margin-right:4px;">Crew:</span>
          ${membersToDisplay.map(m => `
            <button class="cal-crew-pill ${m.id === activeFocusMember.id ? 'active' : ''}" onclick="window.setCalendarMember('${m.id}')">
              <img src="${m.avatar}" class="cal-crew-mini-thumb" />
              <span>${m.name.split(' ')[0]}</span>
            </button>
          `).join('')}
        </div>
      ` : ''}

      <!-- Weekly Status KPI Counters -->
      <div class="cal-status-pill-group">
        <div class="cal-stat-chip finished" title="Completed blocks">
          <i class="fa-solid fa-check-circle"></i>
          <span>${finishedCount} Finished</span>
        </div>
        <div class="cal-stat-chip in-progress" title="Active blocks">
          <i class="fa-solid fa-spinner"></i>
          <span>${inProgCount} In Progress</span>
        </div>
        <div class="cal-stat-chip on-hold" title="Blocks on hold">
          <i class="fa-solid fa-hand"></i>
          <span>${holdCount} On Hold</span>
        </div>
        <div class="cal-stat-chip scheduled" title="Upcoming blocks">
          <i class="fa-regular fa-clock"></i>
          <span>${scheduledCount} Scheduled</span>
        </div>
      </div>
    </div>

    <!-- Weekly Teams-Style Work Blocking Matrix -->
    <div class="calendar-view-card">
      <div class="calendar-controls-bar">
        <div class="cal-nav-group">
          <button class="btn-secondary" style="padding: 5px 9px;" onclick="showToast('Previous week', 'info')"><i class="fa-solid fa-chevron-left"></i></button>
          <span class="cal-date-label">September   September 5, 2026</span>
          <button class="btn-secondary" style="padding: 5px 9px;" onclick="showToast('Next week', 'info')"><i class="fa-solid fa-chevron-right"></i></button>
          <button class="btn-secondary" style="padding: 5px 10px; font-size: 11.5px;" onclick="showToast('Jumped to today', 'info')">Today</button>
        </div>

        <div style="display:flex; align-items:center; gap:12px;">
          <div class="cal-view-tabs">
            <button class="cal-tab-btn" onclick="showToast('Switched to Day view', 'info')">Day</button>
            <button class="cal-tab-btn active">Week</button>
            <button class="cal-tab-btn" onclick="showToast('Switched to Month view', 'info')">Month</button>
          </div>
        </div>
      </div>

      <!-- Modern Teams-Style Weekly Column Grid -->
      <div class="teams-cal-container">
        <!-- Day Columns Header -->
        <div class="teams-cal-header-row">
          <div class="teams-cal-time-col-header">
            <i class="fa-regular fa-clock"></i> GMT+5:30
          </div>
          ${days.map(d => `
            <div class="teams-cal-day-header ${d.current ? 'is-today' : ''}">
              <div class="day-header-title">${d.name}</div>
              <div class="day-header-badge ${d.current ? 'today-badge' : ''}">${d.date}</div>
            </div>
          `).join('')}
        </div>

        <!-- Weekly Body Grid -->
        <div class="teams-cal-body">
          ${days.map(d => {
            const dayBlocks = memberSchedules.filter(s => s.dayKey === d.key || s.date === d.fullDate);
            return `
              <div class="teams-cal-day-column ${d.current ? 'is-today-col' : ''}">
                ${d.current ? `<div class="teams-cal-now-line" style="top: 45%;" title="Current Time"></div>` : ''}

                ${dayBlocks.length === 0 ? `
                  <div class="teams-cal-empty-slot" onclick="${isOwner ? `window.openScheduleModalForMember('${activeFocusMember.id}', '${activeFocusMember.name}')` : ''}">
                    ${isOwner ? `<i class="fa-solid fa-plus"></i> Block Time` : `<span style="color:#CBD5E1;">No Blocks</span>`}
                  </div>
                ` : dayBlocks.map(s => {
                  const isFinished = s.status === 'Finished';
                  const isOnHold = s.status === 'On Hold';
                  const isInProgress = s.status === 'In Progress';
                  const statusClass = isFinished ? 'finished' : (isOnHold ? 'on-hold' : (isInProgress ? 'in-progress' : 'scheduled'));

                  return `
                    <div class="teams-work-block ${statusClass}" onclick="window.openScheduleDetail('${s.id}')">
                      <div class="block-top-bar">
                        <div class="block-time-range">
                          <i class="fa-regular fa-clock" style="font-size:10px;"></i> ${s.startTime} - ${s.endTime}
                        </div>
                        <span class="block-status-tag ${statusClass}">
                          ${isFinished ? '<i class="fa-solid fa-check"></i> Finished' : (isOnHold ? '<i class="fa-solid fa-hand"></i> On Hold' : (isInProgress ? '<i class="fa-solid fa-spinner"></i> In Progress' : 'Scheduled'))}
                        </span>
                      </div>

                      <div class="block-title">${s.title}</div>
                      <div class="block-project-name"><i class="fa-solid fa-folder-closed" style="font-size:10px; opacity:0.7;"></i> ${s.projectName}</div>

                      ${isOnHold && s.holdReason ? `
                        <div class="block-hold-warning">
                          <i class="fa-solid fa-triangle-exclamation"></i> <strong>Hold:</strong> ${s.holdReason}
                        </div>
                      ` : ''}

                      ${s.assignedToQC ? `
                        <div class="block-qc-pill">
                          <i class="fa-solid fa-shield-halved"></i> QC: ${s.qcInspector?.split(' ')[0] || 'Lead'}
                        </div>
                      ` : ''}

                      <!-- Quick Action Strip inside the block (Production Members ONLY can change status) -->
                      ${!isOwner ? `
                        <div class="block-actions-strip" onclick="event.stopPropagation();">
                          <button class="block-action-btn finish-btn ${isFinished ? 'active' : ''}" title="Mark Finished" onclick="window.setMemberScheduleStatus('${s.id}', 'Finished')">
                            <i class="fa-solid fa-check"></i> Finished
                          </button>
                          <button class="block-action-btn hold-btn ${isOnHold ? 'active' : ''}" title="Put On Hold" onclick="window.openHoldReasonModal('${s.id}')">
                            <i class="fa-solid fa-hand"></i> Hold
                          </button>
                          <button class="block-action-btn details-btn" title="View Details" onclick="window.openScheduleDetail('${s.id}')">
                            <i class="fa-solid fa-ellipsis"></i>
                          </button>
                        </div>
                      ` : `
                        <div class="block-actions-strip" onclick="event.stopPropagation();">
                          <button class="block-action-btn details-btn" style="margin-left:auto; width:100%; justify-content:center;" title="View Block Details" onclick="window.openScheduleDetail('${s.id}')">
                            <i class="fa-solid fa-circle-info"></i> View Details
                          </button>
                        </div>
                      `}
                    </div>
                  `;
                }).join('')}

                ${isOwner ? `
                  <div class="teams-cal-add-slot-btn" onclick="window.openScheduleModalForMember('${activeFocusMember.id}', '${activeFocusMember.name}')">
                    <i class="fa-solid fa-plus"></i> Add Block
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 7. TASK BOARD (PO OVERVIEW & PRODUCTION MY TASKS)
// Complete overview of project assignments, who it is assigned to, status, dates & essentials
// -------------------------------------------------------------
function renderTasksView() {
  const isOwner = store.data.currentUser.role === 'Project Owner';
  const currentUserId = store.data.currentUser.id;
  
  let baseTasks = isOwner ? store.data.tasks : store.data.tasks.filter(t => t.assigneeId === currentUserId);

  let filtered = baseTasks;
  if (store.taskFilter === 'in-progress') filtered = filtered.filter(t => t.status === 'In Progress');
  if (store.taskFilter === 'finished') filtered = filtered.filter(t => t.status === 'Finished');
  if (store.taskFilter === 'reworks-assigned') filtered = filtered.filter(t => t.status === 'Reworks Assigned');
  if (store.taskFilter === 'not-started') filtered = filtered.filter(t => t.status === 'Not Started');

  return `
    <div class="page-header-row">
      <div class="page-heading">
        <h1>${isOwner ? 'Task   Project & Resource Overview' : 'My Tasks'}</h1>
        <p>${isOwner ? 'Comprehensive master registry of all projects, assignees, progress, and execution statuses.' : 'Track your assigned workstreams. Filter by In Progress, Finished, Reworks Assigned, or Not Started.'}</p>
      </div>
    </div>

    <!-- Quick Stats Cards on Task Board -->
    ${isOwner ? `
      <div class="metrics-grid-4" style="margin-bottom: 20px;">
        <div class="metric-card" style="padding: 14px 18px;">
          <div class="metric-label" style="font-size: 11px;">Total Active Tasks</div>
          <div class="metric-val" style="font-size: 22px;">${baseTasks.length}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <div class="metric-label" style="font-size: 11px;">In Progress</div>
          <div class="metric-val" style="font-size: 22px; color: #356AE6;">${baseTasks.filter(t => t.status === 'In Progress').length}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <div class="metric-label" style="font-size: 11px;">Reworks Assigned</div>
          <div class="metric-val" style="font-size: 22px; color: #F79009;">${baseTasks.filter(t => t.status === 'Reworks Assigned').length}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <div class="metric-label" style="font-size: 11px;">Finished</div>
          <div class="metric-val" style="font-size: 22px; color: #12B76A;">${baseTasks.filter(t => t.status === 'Finished').length}</div>
        </div>
      </div>
    ` : ''}

    <div class="projects-table-card">
      <div class="table-filter-bar">
        <div class="filter-pills-row">
          <button class="filter-pill ${store.taskFilter === 'all' ? 'active' : ''}" onclick="window.setTaskFilter('all')">All ${isOwner ? 'Tasks' : 'My Tasks'} (${baseTasks.length})</button>
          <button class="filter-pill ${store.taskFilter === 'in-progress' ? 'active' : ''}" onclick="window.setTaskFilter('in-progress')">In Progress (${baseTasks.filter(t => t.status === 'In Progress').length})</button>
          <button class="filter-pill ${store.taskFilter === 'finished' ? 'active' : ''}" onclick="window.setTaskFilter('finished')">Finished (${baseTasks.filter(t => t.status === 'Finished').length})</button>
          <button class="filter-pill ${store.taskFilter === 'reworks-assigned' ? 'active' : ''}" onclick="window.setTaskFilter('reworks-assigned')">Reworks Assigned (${baseTasks.filter(t => t.status === 'Reworks Assigned').length})</button>
          <button class="filter-pill ${store.taskFilter === 'not-started' ? 'active' : ''}" onclick="window.setTaskFilter('not-started')">Not Started (${baseTasks.filter(t => t.status === 'Not Started').length})</button>
        </div>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>Task & Scope</th>
            <th>Project & Client</th>
            ${isOwner ? `<th>Assigned Crew</th>` : ''}
            <th>Start Date</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length > 0 ? filtered.map(t => `
            <tr>
              <td>
                <strong>${t.title}</strong>
                <div style="font-size: 11.5px; color: #64748B;">${t.description}</div>
              </td>
              <td>
                <span class="pw-tag">${t.projectName}</span>
              </td>
              ${isOwner ? `
                <td>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <img src="${store.data.teamMembers.find(m => m.id === t.assigneeId)?.avatar || ''}" style="width: 24px; height: 24px; border-radius: 50%;" />
                    <span><strong>${t.assigneeName || 'Team Member'}</strong></span>
                  </div>
                </td>
              ` : ''}
              <td>${t.startDate}</td>
              <td><strong>${t.dueDate}</strong></td>
              <td>
                ${!isOwner ? `
                  <button class="btn-secondary" style="padding: 4px 10px; font-size: 12px;" onclick="window.toggleTaskStatus('${t.id}')">
                    ${t.status === 'Finished' ? '<i class="fa-solid fa-check" style="color:#12B76A;"></i> Finished' : t.status === 'In Progress' ? '<i class="fa-solid fa-spinner" style="color:#356AE6;"></i> In Progress' : t.status === 'Reworks Assigned' ? '<i class="fa-solid fa-rotate-left" style="color:#F79009;"></i> Reworks Assigned' : '<i class="fa-regular fa-circle"></i> Not Started'}
                  </button>
                ` : `
                  <span class="status-badge ${t.status === 'Finished' ? 'available' : t.status === 'In Progress' ? 'in-prod' : t.status === 'Reworks Assigned' ? 'busy' : 'scheduled'}" style="font-size:11.5px; padding:3px 8px;">
                    ${t.status === 'Finished' ? '<i class="fa-solid fa-check"></i> Finished' : t.status === 'In Progress' ? '<i class="fa-solid fa-spinner"></i> In Progress' : t.status === 'Reworks Assigned' ? '<i class="fa-solid fa-rotate-left"></i> Reworks Assigned' : '<i class="fa-regular fa-circle"></i> Not Started'}
                  </span>
                `}
              </td>
              <td><span class="agenda-tag ${t.priority === 'Critical' ? 'review' : 'prod'}">${t.priority}</span></td>
            </tr>
          `).join('') : `
            <tr>
              <td colspan="${isOwner ? 7 : 6}" style="text-align: center; padding: 32px; color: #94A3B8;">No tasks found matching filter.</td>
            </tr>
          `}
        </tbody>
      </table>
    </div>
  `;
}

// -------------------------------------------------------------
// 8. QC APPROVALS & CLIENT SUBMISSION HUB
// What Quality Controller (QC) delivers to the PO for final client handoff and rework routing
// -------------------------------------------------------------
function renderDeliverablesView() {
  let delivs = store.data.deliverables;
  if (store.deliverableFilter === 'todays-delivery') delivs = delivs.filter(d => d.isTodaysDelivery);
  if (store.deliverableFilter === 'ready-dispatch') delivs = delivs.filter(d => d.dispatchStatus === 'Ready for Client Dispatch');
  if (store.deliverableFilter === 'rework-required') delivs = delivs.filter(d => d.dispatchStatus === 'QC Rework Required');
  if (store.deliverableFilter === 'dispatched') delivs = delivs.filter(d => d.dispatchStatus === 'Dispatched to Client' || d.dispatchStatus === 'Client Signed Off');

  const todaysCount = store.data.deliverables.filter(d => d.isTodaysDelivery).length;
  const readyCount = store.data.deliverables.filter(d => d.dispatchStatus === 'Ready for Client Dispatch').length;
  const reworkCount = store.data.deliverables.filter(d => d.dispatchStatus === 'QC Rework Required').length;
  const signedOffCount = store.data.deliverables.filter(d => d.dispatchStatus === 'Client Signed Off').length;

  return `
    <div class="page-header-row" style="margin-bottom: 0;">
      <div class="page-heading">
        <div style="display:flex; align-items:center; gap:10px;">
          <h1>QC Approvals & Client Submission Hub</h1>
          <span class="status-badge available" style="font-size:11px; padding:3px 8px; border-radius:12px;">
            <i class="fa-solid fa-shield-check"></i> QC Hand-off Stage
          </span>
        </div>
        <p>Review verified assets handed over from QC Lead. Dispatch approved masters directly to enterprise clients or route quality reworks to assigned crew members.</p>
      </div>
      <div class="header-action-btns">
        <button class="btn-primary" onclick="window.openDispatchAllModal()">
          <i class="fa-solid fa-paper-plane"></i> Batch Dispatch Ready Masters
        </button>
      </div>
    </div>

    <!-- 3 Rounded Square KPI Boxes in a Straight Row (User Requirement) -->
    <div class="qc-metrics-square-row">
      <!-- 1) Today's Delivery Count -->
      <div class="qc-square-kpi orange">
        <div class="qc-kpi-header">
          <span class="qc-kpi-label">Today's Delivery</span>
          <div class="qc-kpi-icon orange"><i class="fa-solid fa-truck-fast"></i></div>
        </div>
        <div class="qc-kpi-val">${todaysCount}</div>
        <div class="qc-kpi-subtext alert"><i class="fa-regular fa-clock"></i> Client SLA Today</div>
      </div>

      <!-- 2) Ready to Dispatch -->
      <div class="qc-square-kpi blue">
        <div class="qc-kpi-header">
          <span class="qc-kpi-label">Ready to Dispatch</span>
          <div class="qc-kpi-icon blue"><i class="fa-solid fa-box-archive"></i></div>
        </div>
        <div class="qc-kpi-val">${readyCount}</div>
        <div class="qc-kpi-subtext"><i class="fa-solid fa-check-double"></i> QC Compliance Locked</div>
      </div>

      <!-- 3) QC Calendar Status -->
      <div class="qc-square-kpi green">
        <div class="qc-kpi-header">
          <span class="qc-kpi-label">QC Calendar Status</span>
          <div class="qc-kpi-icon green"><i class="fa-solid fa-calendar-check"></i></div>
        </div>
        <div class="qc-kpi-val">100%</div>
        <div class="qc-kpi-subtext success"><i class="fa-solid fa-shield"></i> All Production Blocks Inspected</div>
      </div>
    </div>

    <!-- Filter Pills Row -->
    <div class="projects-table-card" style="margin-bottom: 20px;">
      <div class="table-filter-bar">
        <div class="filter-pills-row">
          <button class="filter-pill ${store.deliverableFilter === 'all' ? 'active' : ''}" onclick="window.setDeliverableFilter('all')">All Deliverables (${store.data.deliverables.length})</button>
          <button class="filter-pill ${store.deliverableFilter === 'todays-delivery' ? 'active' : ''}" onclick="window.setDeliverableFilter('todays-delivery')">Today's Delivery (${todaysCount})</button>
          <button class="filter-pill ${store.deliverableFilter === 'ready-dispatch' ? 'active' : ''}" onclick="window.setDeliverableFilter('ready-dispatch')">Approved by QC (${readyCount})</button>
          <button class="filter-pill ${store.deliverableFilter === 'rework-required' ? 'active' : ''}" onclick="window.setDeliverableFilter('rework-required')">QC Feedback & Reworks (${reworkCount})</button>
          <button class="filter-pill ${store.deliverableFilter === 'dispatched' ? 'active' : ''}" onclick="window.setDeliverableFilter('dispatched')">Delivered & Signed Off (${signedOffCount})</button>
        </div>
      </div>
    </div>

    <!-- Deliverables Cards Grid -->
    <div class="deliverables-grid">
      ${delivs.map(d => {
        const isApproved = d.qcApprovalStatus === 'Approved by QC';
        const isFeedback = d.qcApprovalStatus === 'Feedback by QC';
        const isClientSignedOff = d.dispatchStatus === 'Client Signed Off';

        return `
          <div class="deliverable-card ${isFeedback ? 'card-qc-feedback' : ''}">
            <div class="deliv-preview-box" style="background-image: url('${d.previewUrl}');">
              <div class="deliv-version-badge">${d.version}</div>
              
              <!-- QC Approval Tag Pill (Green for Approved, Amber for Feedback) -->
              <div class="qc-card-status-pill ${isFeedback ? 'feedback' : 'approved'}">
                <i class="fa-solid ${isFeedback ? 'fa-triangle-exclamation' : 'fa-shield-check'}"></i> 
                ${d.qcApprovalStatus}
              </div>

              ${d.isTodaysDelivery ? `
                <div class="deliv-todays-pill">
                  <i class="fa-solid fa-truck-fast"></i> TODAY'S DELIVERY
                </div>
              ` : ''}
            </div>
            
            <div class="deliv-body">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                <span class="pw-tag">${d.projectName} (${d.clientName})</span>
                <span class="status-badge ${isClientSignedOff ? 'available' : (d.dispatchStatus === 'Dispatched to Client' ? 'in-prod' : (d.dispatchStatus === 'Assigned Rework' ? 'scheduled' : (isFeedback ? 'busy' : 'in-prod')))}">
                  ${isClientSignedOff ? 'Client Signed Off' : (d.dispatchStatus === 'Dispatched to Client' ? 'Sent to Client' : (d.dispatchStatus === 'Assigned Rework' ? 'Assigned Rework' : (isFeedback ? 'QC Feedback' : 'Ready for Client')))}
                </span>
              </div>

              <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 4px; color:#0F172A;">${d.title}</h3>
              <p style="font-size: 12px; color: #64748B; margin-bottom: 10px; line-height: 1.4;">${d.comment}</p>
              
              <!-- Technical Master Info Box -->
              <div class="deliv-file-meta-box ${isFeedback ? 'feedback-border' : ''}">
                <div style="font-family: var(--font-mono); font-size: 11.5px; font-weight: 600; color: #1E293B; margin-bottom: 4px;">
                  <i class="fa-solid ${isFeedback ? 'fa-file-circle-exclamation' : 'fa-file-video'}"></i> ${d.fileName} (${d.fileSize})
                </div>
                <div style="color: #64748B; font-size: 11px;">
                  <i class="fa-solid fa-user-shield"></i> Inspector: <strong>${d.qcInspector}</strong> • ${d.qcApprovedDate}
                </div>
                ${d.assignedCrewName ? `
                  <div style="color: #356AE6; font-size: 11px; margin-top: 3px;">
                    <i class="fa-solid fa-user-pen"></i> Assigned Crew: <strong>${d.assignedCrewName}</strong>
                  </div>
                ` : ''}
              </div>

              <!-- Dedicated QC Feedback Rework Instructions Banner -->
              ${isFeedback && d.reworkNotes ? `
                <div class="qc-feedback-callout">
                  <div style="font-weight: 700; color: #B42318; font-size: 11.5px; margin-bottom: 3px;">
                    <i class="fa-solid fa-wand-magic-sparkles"></i> QC Correction Instructions:
                  </div>
                  <div style="font-size: 11px; color: #7A271A; line-height: 1.4;">
                    ${d.reworkNotes}
                  </div>
                </div>
              ` : ''}

              <!-- Deadlines Row -->
              <div class="deliv-deadlines-strip">
                <div>
                  <span style="color: #64748B; display: block; font-size: 10.5px;">QC Deadline:</span>
                  <strong style="font-size: 11.5px;"><i class="fa-regular fa-calendar-check" style="color: #12B76A;"></i> ${d.qcDeadline}</strong>
                </div>
                <div>
                  <span style="color: #64748B; display: block; font-size: 10.5px;">Client Deadline:</span>
                  <strong style="font-size: 11.5px; ${d.isTodaysDelivery ? 'color: #B54708; font-weight: 800;' : ''}"><i class="fa-regular fa-calendar-star"></i> ${d.clientDeadline}</strong>
                </div>
              </div>

              <!-- PO Action Controls -->
              <div class="deliv-action-row">
                ${d.dispatchStatus === 'Assigned Rework' ? `
                  <!-- Rework Assigned State Button -->
                  <div class="deliv-client-approved-badge" style="background:#FFF9EB; border-color:#FEDF89; color:#B54708;">
                    <i class="fa-solid fa-rotate-left"></i> Assigned Rework (${d.reworkAssignedTo || d.assignedCrewName || 'Krishnakanth'})
                  </div>
                ` : isFeedback ? `
                  <!-- QC Feedback: Assign rework to Krishnakanth -->
                  <button class="btn-primary" style="flex: 1; justify-content: center; background: #F79009; border-color: #F79009; font-size: 12px; font-weight: 700;" onclick="window.assignQCReworkToMember('${d.id}', '${d.assignedCrewId || 'user-2'}', '${d.assignedCrewName || 'Krishnakanth'}')">
                    <i class="fa-solid fa-rotate-left"></i> Assign to ${d.assignedCrewName || 'Krishnakanth'}
                  </button>
                ` : d.dispatchStatus === 'Dispatched to Client' ? `
                  <!-- Sent to Client State Button -->
                  <div class="deliv-client-approved-badge" style="background:#EFF8FF; border-color:#B2DDFF; color:#175CD3;">
                    <i class="fa-solid fa-paper-plane"></i> Sent to ${d.clientName}
                  </div>
                ` : d.dispatchStatus === 'Ready for Client Dispatch' ? `
                  <!-- Approved by QC: Send to Client -->
                  <button class="btn-primary" style="flex: 1; justify-content: center; background: #12B76A; font-size: 12px; font-weight: 700;" onclick="window.dispatchDeliverable('${d.id}')">
                    <i class="fa-solid fa-paper-plane"></i> Send to ${d.clientName}
                  </button>
                ` : isClientSignedOff ? `
                  <!-- Delivered & Approved by Client -->
                  <div class="deliv-client-approved-badge">
                    <i class="fa-solid fa-circle-check"></i> Complete & Approved by Client
                  </div>
                ` : `
                  <button class="btn-secondary" style="flex: 1; justify-content: center; font-size: 12px; color: #356AE6;" onclick="window.simulateClientSignoff('${d.id}')">
                    <i class="fa-solid fa-award"></i> Await Client Sign-off
                  </button>
                `}
                <button class="btn-secondary" style="padding: 6px 12px;" title="View Master Asset Details" onclick="window.openDeliverableDetailsModal('${d.id}')">
                  <i class="fa-regular fa-eye"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// -------------------------------------------------------------
// 9. QUALITY ANALYSIS (PO OVERVIEW OF FEEDBACKS, REWORKS, WEEK-WISE ANALYSIS)
// Clean UX, charts, visual diagrams & simplified UX writing (Requirement 2)
// -------------------------------------------------------------
function renderQualityAnalysisView() {
  const qa = store.data.qualityAnalysis;

  // Render HTML structure, chart canvases will be initialized in initQualityCharts()
  setTimeout(() => initQualityCharts(), 60);

  return `
    <div class="page-header-row">
      <div class="page-heading">
        <h1>Quality & Compliance Intelligence</h1>
        <p>Real-time analytics on first-pass success, rework turnaround times, and defect root-cause categorization.</p>
      </div>
      <div class="header-action-btns">
        <button class="btn-secondary" onclick="showToast('Quality benchmark report exported to CSV', 'success')">
          <i class="fa-solid fa-file-arrow-down"></i> Export QA Audit
        </button>
      </div>
    </div>

    <!-- Clear Guidance Alert -->
    <div class="qa-action-guidance-banner">
      <div class="qa-guidance-content">
        <div class="qa-guidance-icon"><i class="fa-solid fa-chart-line"></i></div>
        <div class="qa-guidance-text">
          <strong>Weekly Quality Health: On Track (91.0% Pass Rate)</strong>
          <p>Color & LUT compliance accounts for 35% of total rework requests. 3D motion passes remain at an industry-leading 96% accuracy.</p>
        </div>
      </div>
      <button class="btn-secondary" style="background:#FFFFFF; font-size:12px;" onclick="window.setAppRoute('tasks')">
        <i class="fa-solid fa-list-check"></i> View Active Rework Tasks
      </button>
    </div>

    <!-- 4 Clean Executive Metric Cards -->
    <div class="metrics-grid-4" style="margin-bottom: 24px;">
      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">First-Pass Approval</span>
          <div class="metric-icon-box green"><i class="fa-solid fa-shield-check"></i></div>
        </div>
        <div class="metric-val">87.4%</div>
        <div class="metric-trend up"><i class="fa-solid fa-arrow-trend-up"></i> +4.2% month-over-month</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">Active Rework Iterations</span>
          <div class="metric-icon-box orange"><i class="fa-solid fa-rotate-left"></i></div>
        </div>
        <div class="metric-val">14 <span style="font-size: 14px; font-weight: 500; color: #64748B;">logged</span></div>
        <div class="metric-trend">Across all 4 active projects</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">Average Fix Turnaround</span>
          <div class="metric-icon-box blue"><i class="fa-solid fa-bolt"></i></div>
        </div>
        <div class="metric-val">3.2 <span style="font-size: 14px; font-weight: 500; color: #64748B;">hours</span></div>
        <div class="metric-trend up"><i class="fa-solid fa-check"></i> 1.8h faster than 5h SLA</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-label">Top Benchmark Suite</span>
          <div class="metric-icon-box purple"><i class="fa-solid fa-award"></i></div>
        </div>
        <div class="metric-val" style="font-size: 18px; margin-top: 4px;">3D Motion Passes</div>
        <div class="metric-trend up">96% zero-defect rate</div>
      </div>
    </div>

    <!-- Visual Analytics: Charts Section -->
    <div class="qa-charts-grid">
      <!-- Line / Bar Trend Chart -->
      <div class="section-panel">
        <div class="panel-header">
          <div class="panel-title-group">
            <h3>Weekly Approval Rate Trend</h3>
            <p>4-Week progression of first-pass submissions vs. revisions required</p>
          </div>
          <span class="role-tag-pill" style="font-size: 11px;">Target: 85%+</span>
        </div>
        <div class="panel-body" style="padding: 16px 20px;">
          <div class="qa-chart-container">
            <canvas id="qa-trend-chart"></canvas>
          </div>
        </div>
      </div>

      <!-- Doughnut Category Distribution -->
      <div class="section-panel">
        <div class="panel-header">
          <div class="panel-title-group">
            <h3>Defects by Category</h3>
            <p>Distribution of feedback logged by Quality Controllers</p>
          </div>
        </div>
        <div class="panel-body" style="padding: 16px 20px;">
          <div class="qa-chart-container">
            <canvas id="qa-category-chart"></canvas>
          </div>
        </div>
      </div>
    </div>

    <!-- Systematic Feedback Categories Breakdown -->
    <div style="margin-bottom: 24px;">
      <div class="panel-title-group" style="margin-bottom: 12px;">
        <h3>Feedback & Defect Categories</h3>
        <p>Clean breakdown of QC checklist criteria, issue severity, and standard operating protocols</p>
      </div>
      <div class="metrics-grid-4">
        ${qa.categories.map(c => `
          <div class="qa-category-card">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                <div class="metric-icon-box ${c.severity === 'High' ? 'red' : c.severity === 'Medium' ? 'orange' : 'blue'}">
                  <i class="fa-solid ${c.icon}"></i>
                </div>
                <span class="qa-tag-badge ${c.severity.toLowerCase()}">${c.severity} Severity</span>
              </div>
              <h4 style="font-size: 14px; font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">${c.name}</h4>
              <div style="font-size: 20px; font-weight: 800; color: var(--text-primary); margin-bottom: 8px;">
                ${c.totalIssues} <span style="font-size: 12px; font-weight: 500; color: #64748B;">issues logged</span>
              </div>
              <p style="font-size: 12px; color: #64748B; line-height: 1.45;">${c.desc}</p>
            </div>
            <div style="margin-top: 14px; padding-top: 10px; border-top: 1px solid #F1F5F9; font-size: 11.5px; color: #356AE6; font-weight: 600; display: flex; align-items: center; justify-content: space-between;">
              <span>Inspection Standard</span>
              <i class="fa-solid fa-chevron-right" style="font-size: 10px;"></i>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Crew Member Quality & Feedback Overview -->
    <div class="section-panel" style="margin-bottom: 24px;">
      <div class="panel-header">
        <div class="panel-title-group">
          <h3>Crew Member Quality & Feedback Overview</h3>
          <p>Individual member pass rates, active rework load, and latest QC controller guidance</p>
        </div>
      </div>
      <div class="panel-body" style="padding: 0;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Crew Member</th>
              <th>Total Submissions</th>
              <th>Reworks Assigned</th>
              <th>Pass Rate</th>
              <th>Latest Quality Controller Notes</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${qa.memberFeedbackRoster.map(m => `
              <tr>
                <td>
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="${m.avatar}" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover;" />
                    <div>
                      <strong>${m.memberName}</strong>
                      <div style="font-size: 11.5px; color: #64748B;">${m.role}</div>
                    </div>
                  </div>
                </td>
                <td><strong>${m.totalDeliveries} cuts</strong></td>
                <td>
                  <span style="${m.reworksAssigned > 0 ? 'color: #F79009; font-weight: 700;' : 'color: #12B76A; font-weight: 700;'}">
                    ${m.reworksAssigned} ${m.reworksAssigned === 1 ? 'rework' : 'reworks'}
                  </span>
                </td>
                <td>
                  <div style="font-size: 12.5px; font-weight: 700; color: #12B76A;">${m.passRate}</div>
                  <div class="utilization-bar-wrap" style="width: 80px; margin-top: 3px;">
                    <div class="utilization-fill" style="width: ${parseFloat(m.passRate)}%; background: #12B76A;"></div>
                  </div>
                </td>
                <td style="max-width: 320px;">
                  <div style="font-size: 12px; color: #334155; line-height: 1.4;">${m.recentFeedback}</div>
                  <div style="font-size: 11px; color: #94A3B8; margin-top: 2px;"><i class="fa-regular fa-clock"></i> Logged: ${m.lastFeedbackDate}</div>
                </td>
                <td>
                  <span class="status-badge ${m.status === 'Resolved' || m.status === 'Clean Track Record' ? 'available' : 'busy'}">${m.status}</span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Chart.js initialization logic
let qaTrendChartInstance = null;
let qaCategoryChartInstance = null;

function initQualityCharts() {
  const trendCanvas = document.getElementById('qa-trend-chart');
  const catCanvas = document.getElementById('qa-category-chart');

  if (typeof Chart === 'undefined') {
    console.warn('Chart.js not loaded yet');
    return;
  }

  // Destroy previous instances if rerendering
  if (qaTrendChartInstance) {
    qaTrendChartInstance.destroy();
    qaTrendChartInstance = null;
  }
  if (qaCategoryChartInstance) {
    qaCategoryChartInstance.destroy();
    qaCategoryChartInstance = null;
  }

  if (trendCanvas) {
    const ctx = trendCanvas.getContext('2d');
    qaTrendChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Week 33 (Aug 11-17)', 'Week 34 (Aug 18-24)', 'Week 35 (Aug 25-31)', 'Week 36 (Current)'],
        datasets: [
          {
            label: 'Pass Rate (%)',
            data: [83.3, 87.5, 90.3, 91.0],
            borderColor: '#12B76A',
            backgroundColor: 'rgba(18, 183, 106, 0.08)',
            fill: true,
            tension: 0.35,
            borderWidth: 2.5,
            pointBackgroundColor: '#12B76A',
            pointRadius: 4.5,
            pointHoverRadius: 6,
            yAxisID: 'y'
          },
          {
            label: 'Total Cuts Submitted',
            data: [18, 24, 31, 22],
            borderColor: '#356AE6',
            backgroundColor: 'rgba(53, 106, 230, 0.65)',
            type: 'bar',
            borderRadius: 4,
            barThickness: 24,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              font: { family: "'Plus Jakarta Sans', sans-serif", size: 12, weight: '600' }
            }
          },
          tooltip: {
            padding: 10,
            cornerRadius: 8,
            titleFont: { family: "'Plus Jakarta Sans', sans-serif", size: 12, weight: '700' },
            bodyFont: { family: "'Plus Jakarta Sans', sans-serif", size: 11.5 }
          }
        },
        scales: {
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            min: 70,
            max: 100,
            ticks: {
              callback: (val) => val + '%'
            },
            grid: {
              color: '#F1F5F9'
            }
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            min: 0,
            max: 40,
            grid: {
              drawOnChartArea: false
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  if (catCanvas) {
    const ctx = catCanvas.getContext('2d');
    qaCategoryChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Color & LUT Compliance', '3D Motion & Physics', 'Audio Loudness & Sync', 'Encoding & Format Specs'],
        datasets: [
          {
            data: [5, 4, 3, 2],
            backgroundColor: ['#F79009', '#F04438', '#356AE6', '#7A5AF8'],
            borderWidth: 2,
            borderColor: '#FFFFFF',
            hoverOffset: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              padding: 14,
              font: { family: "'Plus Jakarta Sans', sans-serif", size: 11.5, weight: '600' }
            }
          },
          tooltip: {
            callbacks: {
              label: (context) => ` ${context.label}: ${context.raw} logged issues`
            }
          }
        },
        cutout: '68%'
      }
    });
  }
}

// -------------------------------------------------------------
// 10. TEAMS CHAT & CHANNELS
// -------------------------------------------------------------
function renderMessagesView() {
  const activeConv = store.data.messages.find(c => c.id === store.activeChatChannel) || store.data.messages[0];

  return `
    <div class="page-header-row" style="margin-bottom: 0;">
      <div class="page-heading">
        <h1>Teams Chat & Project Channels</h1>
        <p>Real-time collaboration across project channels and direct crew messaging.</p>
      </div>
    </div>

    <div class="chat-workspace-card">
      <div class="chat-sidebar">
        <div style="padding: 14px 16px; border-bottom: 1px solid #E2E8F0;">
          <input type="text" placeholder="Search conversations..." style="width: 100%; padding: 6px 10px; border: 1px solid #CBD5E1; border-radius: 6px; font-size: 12.5px;" />
        </div>
        <div class="chat-channels-list">
          <div class="nav-section-title">Project Channels</div>
          ${store.data.messages.filter(c => c.type === 'channel').map(c => `
            <div class="chat-channel-item ${c.id === activeConv.id ? 'active' : ''}" onclick="window.setActiveChatChannel('${c.id}')">
              <span><i class="fa-solid fa-hashtag" style="margin-right: 6px; font-size: 12px;"></i> ${c.name.replace('#', '')}</span>
              ${c.unread > 0 ? `<span class="nav-badge accent">${c.unread}</span>` : ''}
            </div>
          `).join('')}

          <div class="nav-section-title" style="margin-top: 14px;">Direct Messages</div>
          ${store.data.messages.filter(c => c.type === 'direct').map(c => `
            <div class="chat-channel-item ${c.id === activeConv.id ? 'active' : ''}" onclick="window.setActiveChatChannel('${c.id}')">
              <div style="display: flex; align-items: center; gap: 8px;">
                <img src="${c.userAvatar}" style="width: 22px; height: 22px; border-radius: 50%;" />
                <span>${c.name}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="chat-main-pane">
        <div class="chat-header">
          <div>
            <strong style="font-size: 15px;">${activeConv.name}</strong>
            <span style="font-size: 12px; color: #64748B; margin-left: 8px;">${activeConv.participants ? `${activeConv.participants.length} members` : 'Direct message'}</span>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="icon-btn" title="Pin Conversation"><i class="fa-solid fa-thumbtack"></i></button>
            <button class="icon-btn" title="Search in chat"><i class="fa-solid fa-magnifying-glass"></i></button>
          </div>
        </div>

        <div class="chat-messages-area" id="chat-messages-area">
          ${activeConv.thread.map(m => {
            const isMine = m.senderId === store.data.currentUser.id;
            return `
              <div class="chat-msg-row ${isMine ? 'justify-end' : ''}">
                <img src="${m.avatar || store.data.teamMembers.find(u => u.id === m.senderId)?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}" class="chat-msg-avatar" />
                <div class="chat-msg-bubble ${isMine ? 'mine' : ''}">
                  <div class="chat-msg-sender">
                    <strong>${m.senderName}</strong>
                    <span>${m.time}</span>
                  </div>
                  <div>${m.text}</div>
                  ${m.attachments && m.attachments.length > 0 ? `
                    <div style="margin-top: 8px;">
                      ${m.attachments.map(att => `
                        <div class="mail-attachment-chip" style="font-size: 11px;"><i class="fa-solid fa-paperclip"></i> ${att}</div>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="chat-composer">
          <div class="chat-input-row">
            <button class="icon-btn" style="border:none; width: 28px; height: 28px;" title="Attach file" onclick="showToast('File picker opened', 'info')"><i class="fa-solid fa-paperclip"></i></button>
            <input type="text" id="chat-composer-input" placeholder="Type a message in ${activeConv.name}..." onkeydown="if(event.key==='Enter') window.sendChatMessage();" />
            <button class="icon-btn" style="border:none; width: 28px; height: 28px;" title="Add emoji" onclick="showToast('Emoji  ', 'info')"><i class="fa-regular fa-face-smile"></i></button>
            <button class="btn-primary" style="padding: 6px 14px;" onclick="window.sendChatMessage()"><i class="fa-solid fa-paper-plane"></i></button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 11. CLIENT MAIL (OUTLOOK) • PO PRIORITY INBOX & ACTION ENGINE
// -------------------------------------------------------------
function renderMailView() {
  const isOwner = store.data.currentUser.role === 'Project Owner';
  const currentFolder = store.activeMailFolder || 'inbox';
  const currentUserId = store.data.currentUser.id;

  // Role-based filtering:
  // PO sees all client emails
  // Production Member sees personal emails (Tasks assigned, Reworks assigned, Meetings scheduled) or sent emails
  const userVisibleMails = store.data.emails.filter(e => {
    if (isOwner) {
      return !e.recipientId || e.recipientId === currentUserId;
    } else {
      return e.recipientId === currentUserId || (e.folder === 'sent' && e.senderEmail === store.data.currentUser.email);
    }
  });

  const folderMails = userVisibleMails.filter(e => e.folder === currentFolder);
  
  // Filter by priority if selected
  const activePriority = store.mailPriorityFilter || 'all';
  const filteredMails = folderMails.filter(e => {
    if (activePriority === 'all') return true;
    if (activePriority === 'critical') return e.priority === 'Critical SLA';
    if (activePriority === 'high') return e.priority === 'High Priority';
    if (activePriority === 'medium') return e.priority === 'Medium';
    if (activePriority === 'normal') return e.priority === 'Normal';
    return true;
  });

  // Calculate priority counts for badge chips
  const totalCount = folderMails.length;
  const criticalCount = folderMails.filter(e => e.priority === 'Critical SLA').length;
  const highCount = folderMails.filter(e => e.priority === 'High Priority').length;
  const mediumCount = folderMails.filter(e => e.priority === 'Medium').length;
  const normalCount = folderMails.filter(e => e.priority === 'Normal').length;

  const activeMail = store.selectedMail ? 
    filteredMails.find(e => e.id === store.selectedMail.id) || filteredMails[0] : filteredMails[0];

  return `
    <div class="page-header-row" style="margin-bottom: 0;">
      <div class="page-heading">
        <div style="display:flex; align-items:center; gap:8px;">
          <h1>${isOwner ? 'Client Mail & Priority Action Hub' : 'Mail'}</h1>
          ${isOwner ? `
            <span class="status-badge busy" style="font-size:11px; padding:3px 8px; border-radius:12px;">
              <i class="fa-solid fa-bolt"></i> PO Priority Classified
            </span>
          ` : `
            <span class="status-badge active" style="font-size:11px; padding:3px 8px; border-radius:12px;">
              <i class="fa-solid fa-inbox"></i> Studio Inbox
            </span>
          `}
        </div>
        <p>${isOwner ? 'Enterprise client communications classified by SLA urgency with 1-click immediate PO execution workflows.' : 'Studio mail inbox for task briefings, QC rework notices, and scheduled meetings.'}</p>
      </div>
      <div class="header-actions">
        <button class="btn-primary" onclick="window.openComposeMailModal()">
          <i class="fa-solid fa-pen-to-square"></i> New Email
        </button>
      </div>
    </div>

    <!-- Priority Classification Summary Bar -->
    <div class="mail-priority-summary-strip">
      <div class="mail-priority-filter-group">
        <button class="mail-pfilter-pill ${activePriority === 'all' ? 'active' : ''}" onclick="window.setMailPriorityFilter('all')">
          <span>All Mails</span>
          <span class="pfilter-count">${totalCount}</span>
        </button>
        <button class="mail-pfilter-pill critical ${activePriority === 'critical' ? 'active' : ''}" onclick="window.setMailPriorityFilter('critical')">
          <i class="fa-solid fa-triangle-exclamation"></i>
          <span>Critical SLA</span>
          <span class="pfilter-count">${criticalCount}</span>
        </button>
        <button class="mail-pfilter-pill high ${activePriority === 'high' ? 'active' : ''}" onclick="window.setMailPriorityFilter('high')">
          <i class="fa-solid fa-fire"></i>
          <span>High Priority</span>
          <span class="pfilter-count">${highCount}</span>
        </button>
        <button class="mail-pfilter-pill medium ${activePriority === 'medium' ? 'active' : ''}" onclick="window.setMailPriorityFilter('medium')">
          <i class="fa-solid fa-circle-dot"></i>
          <span>Medium</span>
          <span class="pfilter-count">${mediumCount}</span>
        </button>
        <button class="mail-pfilter-pill normal ${activePriority === 'normal' ? 'active' : ''}" onclick="window.setMailPriorityFilter('normal')">
          <i class="fa-solid fa-check"></i>
          <span>Normal</span>
          <span class="pfilter-count">${normalCount}</span>
        </button>
      </div>

      <div class="mail-quick-info">
        <span style="font-size:12px; color:#64748B;"><i class="fa-solid fa-shield-halved" style="color:#356AE6; margin-right:4px;"></i> ${isOwner ? 'Client SLAs automatically tagged from metadata' : 'Direct task & rework notifications from PO and QC Hub'}</span>
      </div>
    </div>

    <div class="mail-workspace-card">
      <!-- Folder Sidebar -->
      <div class="mail-folders-pane">
        <button class="btn-compose-mail" onclick="window.openComposeMailModal()"><i class="fa-solid fa-pen-to-square"></i> New Email</button>
        <div class="mail-folder-item ${store.activeMailFolder === 'inbox' ? 'active' : ''}" onclick="window.setMailFolder('inbox')">
          <span><i class="fa-solid fa-inbox" style="margin-right: 8px;"></i> Inbox</span>
          <span class="nav-badge accent">${userVisibleMails.filter(e => e.folder === 'inbox').length}</span>
        </div>
        <div class="mail-folder-item ${store.activeMailFolder === 'sent' ? 'active' : ''}" onclick="window.setMailFolder('sent')">
          <span><i class="fa-solid fa-paper-plane" style="margin-right: 8px;"></i> Sent</span>
          <span class="nav-badge">${userVisibleMails.filter(e => e.folder === 'sent').length}</span>
        </div>

        ${isOwner ? `
          <div style="margin-top: 24px; padding: 0 8px;">
            <div style="font-size: 11px; font-weight: 800; color: #94A3B8; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 10px;">PO Quick Guide</div>
            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px 12px; font-size: 11.5px; line-height: 1.5; color: #475467;">
              <div style="font-weight:700; color:#0F172A; margin-bottom:4px;"><i class="fa-solid fa-wand-magic-sparkles" style="color:#7A5AF8;"></i> Instant Actions</div>
              Clicking high priority client mails displays immediate execution buttons to dispatch masters or assign tasks instantly without switching menus.
            </div>
          </div>
        ` : `
          <div style="margin-top: 24px; padding: 0 8px;">
            <div style="font-size: 11px; font-weight: 800; color: #94A3B8; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 10px;">Production Guide</div>
            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px 12px; font-size: 11.5px; line-height: 1.5; color: #475467;">
              <div style="font-weight:700; color:#0F172A; margin-bottom:4px;"><i class="fa-solid fa-envelope-circle-check" style="color:#12B76A;"></i> Workspace Mail</div>
              Receive task assignments from Shalin (PO), QC corrections from Marcus, and studio schedule notifications.
            </div>
          </div>
        `}
      </div>

      <!-- Mail List -->
      <div class="mail-list-pane">
        <div class="mail-list-header-bar">
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-weight:800; color:#0F172A; text-transform:uppercase; font-size:11.5px;">${store.activeMailFolder}</span>
            <span class="nav-badge">${filteredMails.length}</span>
          </div>
          <span style="font-size:11px; color:#94A3B8; font-weight:600;"><i class="fa-solid fa-arrow-down-short-wide"></i> Sorted by Priority & Date</span>
        </div>

        <div class="mail-items-container">
          ${filteredMails.length === 0 ? `
            <div style="text-align:center; padding:50px 20px; color:#94A3B8;">
              <i class="fa-solid fa-envelope-open" style="font-size:32px; margin-bottom:12px; opacity:0.6;"></i>
              <p style="font-size:13px; font-weight:600;">No emails found under this priority level.</p>
              <button class="btn-secondary" style="margin-top:10px; font-size:12px;" onclick="window.setMailPriorityFilter('all')">View All Mails</button>
            </div>
          ` : filteredMails.map(m => {
            const isCritical = m.priority === 'Critical SLA';
            const isHigh = m.priority === 'High Priority';
            const isMed = m.priority === 'Medium';
            const isNormal = m.priority === 'Normal';
            const priorityClass = isCritical ? 'critical' : (isHigh ? 'high' : (isMed ? 'medium' : 'normal'));
            const isSelected = activeMail && activeMail.id === m.id;

            return `
              <div class="mail-thread-item ${isSelected ? 'active' : ''} ${!m.read ? 'unread-thread' : ''} priority-border-${priorityClass}" onclick="window.selectMailThread('${m.id}')">
                <div class="mail-thread-top">
                  <div style="display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1;">
                    ${!m.read ? `<div class="unread-dot-indicator"></div>` : ''}
                    <strong class="mail-sender-name">${m.sender}</strong>
                  </div>
                  <div style="display: flex; align-items: center; gap: 6px; flex-shrink: 0;">
                    ${m.starred ? `<i class="fa-solid fa-star" style="color: #F79009; font-size: 11px;"></i>` : ''}
                    <span class="mail-date-label">${m.date}</span>
                  </div>
                </div>

                <div class="mail-thread-subject" style="${!m.read ? 'color: #0F172A; font-weight: 700;' : ''}">
                  ${m.subject}
                </div>

                <div class="mail-thread-snippet">${m.snippet}</div>

                <!-- Priority Badge & Action Pill Row -->
                <div class="mail-item-meta-row">
                  <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                    <span class="mail-priority-badge ${priorityClass}">
                      <i class="fa-solid ${isCritical ? 'fa-triangle-exclamation' : (isHigh ? 'fa-fire' : (isMed ? 'fa-circle-dot' : 'fa-check'))}"></i>
                      ${m.priority || 'Normal'}
                    </span>
                    ${m.projectName ? `<span class="mail-proj-chip">${m.projectName}</span>` : ''}
                  </div>

                  <!-- Only render immediate action button pills for Project Owner -->
                  ${isOwner && m.actionLabel ? `
                    <button class="mail-quick-action-pill ${priorityClass}" title="Take Action Immediately" onclick="event.stopPropagation(); window.executeMailAction('${m.actionType}', '${m.actionTarget}', '${m.id}')">
                      <i class="fa-solid fa-bolt"></i> ${m.actionLabel}
                    </button>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Mail Detail Body -->
      <div class="mail-detail-pane">
        ${activeMail ? `
          <div class="mail-detail-header">
            <!-- Priority & Status Top Bar -->
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="mail-priority-badge ${activeMail.priority === 'Critical SLA' ? 'critical' : (activeMail.priority === 'High Priority' ? 'high' : (activeMail.priority === 'Medium' ? 'medium' : 'normal'))}" style="font-size:12px; padding:4px 10px;">
                  <i class="fa-solid ${activeMail.priority === 'Critical SLA' ? 'fa-triangle-exclamation' : (activeMail.priority === 'High Priority' ? 'fa-fire' : 'fa-circle-dot')}"></i>
                  ${activeMail.priority || 'Normal Priority'}
                </span>
                ${activeMail.projectName ? `<span class="mail-proj-chip" style="font-size:12px; padding:3px 10px;">${activeMail.projectName}</span>` : ''}
                <span style="font-size:12px; color:#64748B;">${isOwner ? '• Client Verified Channel' : '• Studio Internal Channel'}</span>
              </div>
              <div style="display: flex; gap: 8px;">
                <button class="btn-secondary" onclick="window.openReplyMailModal('${activeMail.id}')"><i class="fa-solid fa-reply"></i> Reply</button>
                <button class="btn-secondary" onclick="showToast('Email forwarded to internal team', 'info')"><i class="fa-solid fa-share"></i> Forward</button>
              </div>
            </div>

            <h2 class="mail-detail-subject">${activeMail.subject}</h2>

            <div style="display: flex; align-items: center; gap: 12px; margin-top: 12px;">
              <div class="sidebar-avatar-wrap"><div class="sidebar-logo-icon" style="width:40px; height:40px; font-size:16px;"><i class="fa-solid fa-user-tie"></i></div></div>
              <div>
                <strong style="font-size:14px;">${activeMail.sender}</strong> <span style="color: #64748B; font-size: 12.5px;">&lt;${activeMail.senderEmail}&gt;</span>
                <div style="font-size: 11.5px; color: #94A3B8; margin-top:2px;">To: ${activeMail.recipient} • ${activeMail.date}</div>
              </div>
            </div>
          </div>

          <!-- PO ONLY: IMMEDIATE ACTION BANNER (Removed completely from Production Member) -->
          ${isOwner && activeMail.actionLabel ? `
            <div class="po-immediate-action-card ${activeMail.priority === 'Critical SLA' ? 'critical' : (activeMail.priority === 'High Priority' ? 'high' : 'normal')}">
              <div class="po-action-left">
                <div class="po-action-icon">
                  <i class="fa-solid ${activeMail.priority === 'Critical SLA' ? 'fa-bolt' : 'fa-list-check'}"></i>
                </div>
                <div>
                  <div class="po-action-title">
                    <strong>PO Action Required:</strong> ${activeMail.actionLabel}
                  </div>
                  <div class="po-action-desc">
                    ${activeMail.priority === 'Critical SLA' ? 'Client has flagged this deliverable with strict deadline SLA. Click below to execute immediate resolution.' : 'Directly resolve client requirement into production workflow.'}
                  </div>
                </div>
              </div>
              <div class="po-action-right">
                <button class="btn-primary po-action-btn ${activeMail.priority === 'Critical SLA' ? 'btn-critical-action' : ''}" onclick="window.executeMailAction('${activeMail.actionType}', '${activeMail.actionTarget}', '${activeMail.id}')">
                  <i class="fa-solid fa-arrow-right"></i> Take Action Now
                </button>
              </div>
            </div>
          ` : ''}

          <div class="mail-body-content" style="white-space: pre-line; line-height: 1.6;">${activeMail.body}</div>

          ${activeMail.attachments && activeMail.attachments.length > 0 ? `
            <div style="border-top: 1px solid #E2E8F0; padding-top: 16px; margin-top: 24px;">
              <div style="font-size: 12.5px; font-weight: 700; margin-bottom: 10px; color:#334155; display:flex; align-items:center; gap:6px;">
                <i class="fa-solid fa-paperclip"></i> Attachments (${activeMail.attachments.length})
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${activeMail.attachments.map(att => `
                  <div class="mail-attachment-chip" onclick="showToast('Downloaded ${att.name}', 'success')">
                    <i class="fa-solid fa-file-arrow-down" style="color:#356AE6;"></i> 
                    <span>${att.name}</span> 
                    <span style="color: #94A3B8; font-size: 11px;">(${att.size})</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        ` : `<div style="text-align: center; padding: 60px; color: #94A3B8;">Select an email to view conversation.</div>`}
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 12. TEAM ROSTER
// -------------------------------------------------------------
function renderTeamRosterView() {
  return `
    <div class="page-header-row">
      <div class="page-heading">
        <h1>Team Roster & Workload Capacity</h1>
        <p>Production crew directory, specialized skills, and current allocations.</p>
      </div>
    </div>

    <div class="deliverables-grid">
      ${store.data.teamMembers.map(m => `
        <div class="section-panel" style="padding: 20px; cursor: pointer;" onclick="window.openMemberModal('${m.id}')">
          <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 14px;">
            <img src="${m.avatar}" style="width: 52px; height: 52px; border-radius: 50%; object-fit: cover;" />
            <div>
              <strong style="font-size: 15px;">${m.name}</strong>
              <div style="font-size: 12px; color: #64748B;">${m.title}</div>
              <span class="status-badge ${m.status === 'Available' ? 'available' : m.status === 'In Production' ? 'in-prod' : 'busy'}" style="margin-top: 4px; display: inline-block;">${m.status}</span>
            </div>
          </div>

          <div style="font-size: 12px; margin-bottom: 12px;">
            <span style="color: #64748B;">Current Project:</span> <strong>${m.currentProject || 'None'}</strong>
          </div>

          <div style="margin-bottom: 14px;">
            <div style="display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 700; margin-bottom: 4px;">
              <span>Workload Utilization</span>
              <span>${m.utilization}%</span>
            </div>
            <div class="utilization-bar-wrap" style="width: 100%;"><div class="utilization-fill" style="width: ${m.utilization}%;"></div></div>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${m.skills.map(s => `<span class="pw-tag" style="font-size: 10.5px;">${s}</span>`).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderSettingsView() {
  return `
    <div class="page-header-row">
      <div class="page-heading">
        <h1>Workspace Preferences & Settings</h1>
        <p>Configure notifications, working hours, and operational parameters for Vertex FLOWOPS.</p>
      </div>
    </div>

    <div class="section-panel" style="max-width: 680px;">
      <div class="panel-header">
        <div class="panel-title-group">
          <h3>Production Schedule Constraints</h3>
        </div>
      </div>
      <div class="panel-body">
        <div class="form-group">
          <label>Standard Working Hours</label>
          <div style="display: flex; gap: 12px;">
            <input type="time" value="09:00" class="top-search-input" style="flex: 1;" />
            <input type="time" value="18:00" class="top-search-input" style="flex: 1;" />
          </div>
        </div>
        <div class="form-group">
          <label>Timezone</label>
          <select class="top-search-input">
            <option>UTC+05:30 (IST - Indian Standard Time)</option>
            <option>UTC-08:00 (PST - San Francisco HQ)</option>
            <option>UTC+00:00 (GMT - London Studio)</option>
          </select>
        </div>
        <div style="margin-top: 20px;">
          <h4 style="font-size: 14px; font-weight: 700; margin-bottom: 12px;">Notification Channels</h4>
          <label class="checkbox-label" style="margin-bottom: 8px;"><input type="checkbox" checked /> Email notifications for client deliverable dispatches</label>
          <label class="checkbox-label" style="margin-bottom: 8px;"><input type="checkbox" checked /> Desktop alert on calendar schedule modifications</label>
          <label class="checkbox-label"><input type="checkbox" checked /> Client mail sync alerts</label>
        </div>
        <button class="btn-primary" style="margin-top: 20px;" onclick="showToast('Settings saved successfully', 'success')">Save Preferences</button>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// 13. GLOBAL EVENT LISTENERS & MODAL HANDLERS
// -------------------------------------------------------------
function attachGlobalEvents() {
  const toggleBtn = document.getElementById('btn-toggle-sidebar');
  if (toggleBtn) {
    toggleBtn.onclick = () => {
      store.sidebarCollapsed = !store.sidebarCollapsed;
      store.notify();
    };
  }

  const quickAddBtn = document.getElementById('btn-top-quick-add');
  if (quickAddBtn) {
    quickAddBtn.onclick = () => {
      if (store.data.currentUser.role === 'Project Owner') {
        openQuickActionOwnerModal();
      } else {
        openQuickActionMemberModal();
      }
    };
  }

  const notifBtn = document.getElementById('btn-top-notifs');
  const notifMenu = document.getElementById('notif-menu-dropdown');
  if (notifBtn && notifMenu) {
    notifBtn.onclick = (e) => {
      e.stopPropagation();
      notifMenu.classList.toggle('hidden');
      document.getElementById('sidebar-profile-drawer')?.classList.add('hidden');
    };
  }

  document.onclick = (e) => {
    document.getElementById('notif-menu-dropdown')?.classList.add('hidden');
    document.getElementById('search-results-box')?.classList.add('hidden');
    const profileDrawer = document.getElementById('sidebar-profile-drawer');
    const userCard = document.getElementById('btn-sidebar-user');
    if (profileDrawer && !profileDrawer.contains(e.target) && !userCard?.contains(e.target)) {
      profileDrawer.classList.add('hidden');
    }
  };

  const searchInput = document.getElementById('global-search-input');
  const searchResultsBox = document.getElementById('search-results-box');
  if (searchInput && searchResultsBox) {
    searchInput.oninput = (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        searchResultsBox.classList.add('hidden');
        return;
      }
      const matchTasks = store.data.tasks.filter(t => t.title.toLowerCase().includes(q) || t.projectName.toLowerCase().includes(q));
      const matchDelivs = store.data.deliverables.filter(d => d.title.toLowerCase().includes(q) || d.clientName.toLowerCase().includes(q));
      const matchMembers = store.data.teamMembers.filter(m => m.name.toLowerCase().includes(q));

      searchResultsBox.innerHTML = `
        <div class="search-category-title">Tasks (${matchTasks.length})</div>
        ${matchTasks.map(t => `
          <div class="search-item-row" onclick="window.setAppRoute('tasks')">
            <div class="search-item-left">
              <div class="search-item-icon" style="background:#ECFDF3; color:#12B76A;"><i class="fa-solid fa-list-check"></i></div>
              <div class="search-item-text"><strong>${t.title}</strong><span>${t.projectName} • ${t.status}</span></div>
            </div>
          </div>
        `).join('')}

        <div class="search-category-title">Deliverables (${matchDelivs.length})</div>
        ${matchDelivs.map(d => `
          <div class="search-item-row" onclick="window.setAppRoute('deliverables')">
            <div class="search-item-left">
              <div class="search-item-icon" style="background:#EFF8FF; color:#356AE6;"><i class="fa-solid fa-box-archive"></i></div>
              <div class="search-item-text"><strong>${d.title}</strong><span>Client: ${d.clientName} • ${d.qcApprovalStatus}</span></div>
            </div>
          </div>
        `).join('')}

        <div class="search-category-title">People (${matchMembers.length})</div>
        ${matchMembers.map(m => `
          <div class="search-item-row" onclick="window.openMemberModal('${m.id}')">
            <div class="search-item-left">
              <img src="${m.avatar}" style="width:28px; height:28px; border-radius:50%;" />
              <div class="search-item-text"><strong>${m.name}</strong><span>${m.title}</span></div>
            </div>
          </div>
        `).join('')}
      `;
      searchResultsBox.classList.remove('hidden');
    };
  }
}

// Window Global Helper Attachments
window.appGoBack = () => store.goBack();
window.toggleBottomProfileMenu = (e) => {
  if (e) e.stopPropagation();
  const drawer = document.getElementById('sidebar-profile-drawer');
  if (drawer) {
    drawer.classList.toggle('hidden');
    document.getElementById('notif-menu-dropdown')?.classList.add('hidden');
  }
};
window.setAppRoute = (route, param = null) => {
  document.getElementById('sidebar-profile-drawer')?.classList.add('hidden');
  store.setRoute(route, param);
};
window.setTaskFilter = (f) => { store.taskFilter = f; store.notify(); };
window.setDeliverableFilter = (f) => { store.deliverableFilter = f; store.notify(); };
window.setCalendarMember = (memberId) => {
  store.calendarSelectedMember = memberId;
  store.notify();
};
window.setMailFolder = (folder) => { 
  store.activeMailFolder = folder; 
  store.selectedMail = null; 
  store.notify(); 
};

window.setMailPriorityFilter = (priority) => {
  store.mailPriorityFilter = priority;
  store.selectedMail = null;
  store.notify();
};

window.executeMailAction = (actionType, actionTarget, mailId) => {
  const mail = store.data.emails.find(e => e.id === mailId);
  if (mail) mail.read = true;

  if (actionType === 'dispatch') {
    // Open deliverable modal or direct dispatch
    const deliv = store.data.deliverables.find(d => d.id === actionTarget) || store.data.deliverables[0];
    if (deliv) {
      window.openDeliverableDetailsModal(deliv.id);
    } else {
      store.setRoute('deliverables');
    }
  } else if (actionType === 'assign-task') {
    window.openCreateTaskModal(actionTarget);
  } else if (actionType === 'calendar-block') {
    window.openScheduleModal();
  } else if (actionType === 'qa-hub') {
    store.setRoute('quality');
    showToast('Routed to Quality Analysis & Defect Matrix', 'info');
  } else if (actionType === 'reply-mail') {
    window.openReplyMailModal(mailId || actionTarget);
  } else if (actionType === 'view-deliv') {
    store.setRoute('deliverables');
  } else {
    showToast(`Action executed for ${mail?.sender || 'Client'}`, 'success');
  }
};

window.selectMailThread = (id) => { 
  const mail = store.data.emails.find(e => e.id === id);
  if (mail) {
    mail.read = true;
    store.selectedMail = mail;
  }
  store.notify(); 
};

window.setActiveChatChannel = (id) => { 
  store.activeChatChannel = id; 
  const conv = store.data.messages.find(c => c.id === id);
  if (conv && conv.unread) {
    conv.unread = 0;
  }
  store.notify(); 
};

window.sendChatMessage = () => {
  const input = document.getElementById('chat-composer-input');
  if (input && input.value.trim()) {
    store.sendMessage(store.activeChatChannel, input.value.trim());
    input.value = '';
    store.notify();
  }
};

window.toggleTaskStatus = (taskId) => {
  const task = store.data.tasks.find(t => t.id === taskId);
  if (!task) return;
  // Cycle: Not Started -> In Progress -> Reworks Assigned -> Finished
  let nextStatus = 'In Progress';
  if (task.status === 'Not Started') nextStatus = 'In Progress';
  else if (task.status === 'In Progress') nextStatus = 'Finished';
  else if (task.status === 'Finished') nextStatus = 'Reworks Assigned';
  else if (task.status === 'Reworks Assigned') nextStatus = 'Finished';

  store.updateTaskStatus(taskId, nextStatus);
  store.notify();
};

window.dispatchDeliverable = (delivId) => {
  store.dispatchDeliverableToClient(delivId);
};

window.simulateClientSignoff = (delivId) => {
  const deliv = store.data.deliverables.find(d => d.id === delivId);
  if (deliv) {
    deliv.dispatchStatus = 'Client Signed Off';
    store.save();
    showToast(`Client ${deliv.clientName} officially signed off on ${deliv.title}!`, 'success');
  }
};

// Member schedule status toggles
window.setMemberScheduleStatus = (schedId, status) => {
  store.updateScheduleStatus(schedId, status);
};

window.openHoldReasonModal = (schedId) => {
  const sched = store.data.schedules.find(s => s.id === schedId);
  openModal(`
    <div class="modal-header">
      <h3>• Put Production Block On Hold</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <p style="color:#64748B; font-size:13px; margin-bottom:14px;">
        Let Project Owner (${store.data.teamMembers[0].name}) know what information or asset is missing so they can unblock you immediately.
      </p>
      <div class="form-group">
        <label>Reason for Hold (Sent directly to PO)</label>
        <textarea id="hold-reason-input" rows="4" class="top-search-input" placeholder="e.g. Unclear color LUT requirements / Missing 3D CAD files / Awaiting copy approval.">Unclear color LUT requirements in European broadcast specifications.</textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Cancel</button>
      <button class="btn-primary" style="background:#F79009;" onclick="window.confirmHoldReason('${schedId}')">
        <i class="fa-solid fa-bell"></i> Submit Hold & Notify PO
      </button>
    </div>
  `);
};

window.confirmHoldReason = (schedId) => {
  const reason = document.getElementById('hold-reason-input')?.value || 'Unclear specifications';
  store.updateScheduleStatus(schedId, 'On Hold', reason);
  closeModal();
};

// PO Assign to QC modal
window.openAssignQCModal = (schedId) => {
  const sched = store.data.schedules.find(s => s.id === schedId);
  openModal(`
    <div class="modal-header">
      <h3>• Assign Finished Block to Quality Controller (QC)</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <p style="color:#64748B; font-size:13px; margin-bottom:14px;">
        Production member finished work on <strong>${sched?.title}</strong>. Route to QC to inspect technical compliance and approve the master for client dispatch.
      </p>
      <div class="form-group">
        <label>QC Inspector</label>
        <select id="assign-qc-select" class="top-search-input">
          <option value="Marcus Vance (QC Lead)">Marcus Vance (QC Lead & Compliance)</option>
          <option value="Elena Rostova (Global QC)">Elena Rostova (Senior Technical QA)</option>
        </select>
      </div>
      <div class="form-group">
        <label>QC Inspection Instructions</label>
        <textarea rows="3" class="top-search-input">Verify 4K ProRes color conform, stereo mix loudness (-24 LKFS), and frame hold timing.</textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Cancel</button>
      <button class="btn-primary" style="background:#7A5AF8;" onclick="window.confirmAssignQC('${schedId}')">
        <i class="fa-solid fa-shield-halved"></i> Route to QC
      </button>
    </div>
  `);
};

window.confirmAssignQC = (schedId) => {
  const qcName = document.getElementById('assign-qc-select')?.value || 'Marcus Vance (QC Lead)';
  store.assignScheduleToQC(schedId, qcName);
  closeModal();
};

window.openDeliverableDetailsModal = (delivId) => {
  const deliv = store.data.deliverables.find(d => d.id === delivId);
  if (!deliv) return;

  openModal(`
    <div class="modal-header">
      <h3>Deliverable Master Details</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <span class="pw-tag">${deliv.projectName}</span>
        <span class="status-badge available"><i class="fa-solid fa-shield-check"></i> ${deliv.qcApprovalStatus}</span>
      </div>
      <h2 style="font-size: 18px; font-weight: 800; margin-bottom: 6px;">${deliv.title}</h2>
      <p style="color: #64748B; font-size: 13px; margin-bottom: 16px;">${deliv.comment}</p>
      
      <div style="background: #F8FAFC; padding: 14px; border-radius: 8px; font-size: 13px; line-height: 1.6; margin-bottom: 16px;">
        <div><strong>Client:</strong> ${deliv.clientName}</div>
        <div><strong>File:</strong> ${deliv.fileName} (${deliv.fileSize})</div>
        <div><strong>Version:</strong> ${deliv.version}</div>
        <div><strong>QC Lead:</strong> ${deliv.qcInspector} (Approved: ${deliv.qcApprovedDate})</div>
        <div><strong>QC Deadline:</strong> ${deliv.qcDeadline}</div>
        <div><strong>Client Deadline:</strong> <span style="${deliv.isTodaysDelivery ? 'color:#B54708; font-weight:700;' : ''}">${deliv.clientDeadline} ${deliv.isTodaysDelivery ? "(Today's Delivery)" : ''}</span></div>
        <div><strong>Dispatch Status:</strong> ${deliv.dispatchStatus}</div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Close</button>
      ${deliv.dispatchStatus === 'Ready for Client Dispatch' ? `
        <button class="btn-primary" style="background:#12B76A;" onclick="closeModal(); window.dispatchDeliverable('${deliv.id}');">
          <i class="fa-solid fa-paper-plane"></i> Dispatch to ${deliv.clientName}
        </button>
      ` : ''}
    </div>
  `);
};

window.openDispatchAllModal = () => {
  openModal(`
    <div class="modal-header">
      <h3>Batch Dispatch Approved Masters to Clients</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <p style="color: #64748B; font-size: 13.5px; margin-bottom: 14px;">
        The following files have <strong>100% QC Approval</strong> and will be transmitted to respective client portals:
      </p>
      <div style="background: #F8FAFC; padding: 12px; border-radius: 8px; margin-bottom: 16px; font-size: 13px; line-height: 1.8;">
        <div>• <strong>Nike Global:</strong> Nike_Aurora_Social_V1_ProRes4444.mov (1.4 GB)</div>
        <div>• <strong>Samsung Electronics:</strong> Samsung_Nova_4K_Interactive_QC_Pass.zip (4.2 GB)</div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Cancel</button>
      <button class="btn-primary" style="background: #12B76A;" onclick="closeModal(); store.data.deliverables.forEach(d => { if (d.dispatchStatus === 'Ready for Client Dispatch') d.dispatchStatus = 'Dispatched to Client'; }); store.save(); showToast('All ready masters dispatched to clients!', 'success');">
        <i class="fa-solid fa-paper-plane"></i> Confirm & Dispatch All
      </button>
    </div>
  `);
};

window.openScheduleModal = () => {
  openModal(`
    <div class="modal-header">
      <h3>Schedule Production Work Block</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-group">
        <label>Select Project</label>
        <select id="modal-sched-project" class="top-search-input">
          ${store.data.projects.map(p => `<option value="${p.id}">${p.name} (${p.client})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Assign Production Member</label>
        <select id="modal-sched-member" class="top-search-input">
          ${store.data.teamMembers.slice(1).map(m => `<option value="${m.id}">${m.name} (${m.title})</option>`).join('')}
        </select>
      </div>
      <div style="display: flex; gap: 12px;">
        <div class="form-group" style="flex: 1;">
          <label>Start Time</label>
          <input type="time" id="modal-sched-start" value="10:00" class="top-search-input" />
        </div>
        <div class="form-group" style="flex: 1;">
          <label>End Time</label>
          <input type="time" id="modal-sched-end" value="13:00" class="top-search-input" />
        </div>
      </div>
      <div class="form-group">
        <label>Block Title / Objective</label>
        <input type="text" id="modal-sched-title" value="Motion Design & Lookdev Pass" class="top-search-input" />
      </div>
      <div class="form-group">
        <label>Schedule Type</label>
        <select id="modal-sched-type" class="top-search-input">
          <option>Production</option>
          <option>Review</option>
          <option>Client Call</option>
          <option>Internal</option>
        </select>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Cancel</button>
      <button class="btn-primary" onclick="window.confirmAddSchedule()">Confirm Calendar Block</button>
    </div>
  `);
};

window.openScheduleModalForMember = (memberId, memberName) => {
  window.openScheduleModal();
  setTimeout(() => {
    const sel = document.getElementById('modal-sched-member');
    if (sel) sel.value = memberId;
  }, 50);
};

window.confirmAddSchedule = () => {
  const projId = document.getElementById('modal-sched-project').value;
  const memberId = document.getElementById('modal-sched-member').value;
  const project = store.data.projects.find(p => p.id === projId);
  const member = store.data.teamMembers.find(m => m.id === memberId);
  const title = document.getElementById('modal-sched-title').value;
  const start = document.getElementById('modal-sched-start').value;
  const end = document.getElementById('modal-sched-end').value;
  const type = document.getElementById('modal-sched-type').value;

  const newSchedId = 'sched-' + Date.now();
  store.data.schedules.unshift({
    id: newSchedId,
    projectId: projId,
    projectName: project?.name || 'Project Aurora',
    userId: memberId,
    userName: member?.name || 'Team Member',
    date: '2026-09-05',
    startTime: start,
    endTime: end,
    title: title,
    type: type,
    status: 'Scheduled',
    holdReason: '',
    assignedToQC: false,
    qcInspector: '',
    color: '#356AE6',
    description: `Allocated production time for ${project?.name}`
  });

  // Direct notification to the production member (e.g., Krishnakanth)
  store.addNotification({
    title: `• New Schedule Block: ${project?.name || 'Project Aurora'}`,
    message: `${store.data.currentUser.name} (Project Owner) blocked your calendar for "${title}" (${start} – ${end}).`,
    type: 'calendar',
    target: 'calendar',
    targetId: newSchedId,
    recipientId: memberId,
    recipientRole: 'Production Member',
    assigneeId: memberId
  });

  // Activity stream
  store.addActivity({
    user: store.data.currentUser.name,
    avatar: store.data.currentUser.avatar,
    action: 'scheduled calendar block for',
    target: `${member?.name} • ${title}`,
    project: project?.name || 'Project Aurora'
  });

  closeModal();
  store.save();
  showToast(`Production block allocated for ${member?.name}! Notification sent.`, 'success');
};

window.openCreateTaskModal = (prefProjId = 'proj-1') => {
  openModal(`
    <div class="modal-header">
      <h3>Assign New Task (Project Owner)</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-group">
        <label>Project</label>
        <select id="task-create-proj" class="top-search-input">
          ${store.data.projects.map(p => `<option value="${p.id}" ${p.id === prefProjId ? 'selected' : ''}>${p.name} (${p.client})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>Task Title</label>
        <input type="text" id="task-create-title" value="Audio Mastering Pass" class="top-search-input" />
      </div>
      <div class="form-group">
        <label>Assign Crew Member</label>
        <select id="task-create-member" class="top-search-input">
          ${store.data.teamMembers.slice(1).map(m => `<option value="${m.id}">${m.name} (${m.title})</option>`).join('')}
        </select>
      </div>
      <div style="display: flex; gap: 12px;">
        <div class="form-group" style="flex: 1;">
          <label>Start Date</label>
          <input type="date" id="task-create-start" value="2026-09-08" class="top-search-input" />
        </div>
        <div class="form-group" style="flex: 1;">
          <label>Due Date</label>
          <input type="date" id="task-create-due" value="2026-09-14" class="top-search-input" />
        </div>
      </div>
      <div class="form-group">
        <label>Priority</label>
        <select id="task-create-priority" class="top-search-input">
          <option>High</option>
          <option>Critical</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>
      <div class="form-group">
        <label>Description & Requirements</label>
        <textarea id="task-create-desc" rows="3" class="top-search-input">Master export for broadcast delivery and client handoff.</textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Cancel</button>
      <button class="btn-primary" onclick="window.confirmCreateTask()">Assign Task</button>
    </div>
  `);
};

window.confirmCreateTask = () => {
  const projId = document.getElementById('task-create-proj').value;
  const project = store.data.projects.find(p => p.id === projId);
  const memberId = document.getElementById('task-create-member').value;
  const member = store.data.teamMembers.find(m => m.id === memberId);
  const title = document.getElementById('task-create-title').value;
  const start = document.getElementById('task-create-start').value;
  const due = document.getElementById('task-create-due').value;
  const priority = document.getElementById('task-create-priority').value;
  const desc = document.getElementById('task-create-desc').value;

  const newTaskId = 'task-' + Date.now();
  store.data.tasks.unshift({
    id: newTaskId,
    projectId: projId,
    projectName: project?.name || 'Project Aurora',
    title: title,
    assigneeId: memberId,
    assigneeName: member?.name || 'Team Member',
    status: 'Not Started',
    priority: priority,
    startDate: start,
    dueDate: due,
    description: desc,
    progress: 0,
    commentsCount: 0,
    attachmentsCount: 0
  });

  // Direct notification to the production member
  store.addNotification({
    title: `• New Task Assigned: ${project?.name || 'Project Aurora'}`,
    message: `${store.data.currentUser.name} (Project Owner) assigned "${title}" to you (Due: ${due}).`,
    type: 'task',
    target: 'tasks',
    targetId: newTaskId,
    recipientId: memberId,
    recipientRole: 'Production Member',
    assigneeId: memberId
  });

  // Activity stream
  store.addActivity({
    user: store.data.currentUser.name,
    avatar: store.data.currentUser.avatar,
    action: 'assigned new task to',
    target: `${member?.name} • ${title}`,
    project: project?.name || 'Project Aurora'
  });

  store.save();
  closeModal();
  showToast(`Task assigned to ${member?.name}! Notification sent.`, 'success');
};

window.openScheduleDetail = (schedId) => {
  const sched = store.data.schedules.find(s => s.id === schedId);
  if (!sched) return;
  const isOwner = store.data.currentUser.role === 'Project Owner';

  openModal(`
    <div class="modal-header">
      <h3>Scheduled Block Details</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <span class="pw-tag">${sched.projectName}</span>
        <span class="status-badge ${sched.status === 'Finished' ? 'available' : sched.status === 'On Hold' ? 'busy' : 'in-prod'}">
          ${sched.status}
        </span>
      </div>
      <h2 style="font-size: 18px; font-weight: 800; margin-bottom: 6px;">${sched.title}</h2>
      <p style="color: #64748B; font-size: 13.5px; margin-bottom: 16px;">${sched.description}</p>
      
      <div style="background: #F8FAFC; padding: 14px; border-radius: 8px; font-size: 13px; line-height: 1.6;">
        <div><strong>Crew Member:</strong> ${sched.userName}</div>
        <div><strong>Scheduled Time:</strong> ${sched.startTime} - ${sched.endTime} (${sched.date})</div>
        <div><strong>Status:</strong> ${sched.status}</div>
        ${sched.status === 'On Hold' ? `<div style="color:#F04438; margin-top:6px;"><strong>Hold Reason:</strong> ${sched.holdReason || 'Unclear requirements'}</div>` : ''}
        ${sched.assignedToQC ? `<div style="color:#7A5AF8; margin-top:6px;"><strong>QC Status:</strong> Assigned to ${sched.qcInspector}</div>` : ''}
      </div>

      <!-- Member action buttons -->
      ${!isOwner ? `
        <div style="margin-top: 16px;">
          <label style="font-size: 12px; font-weight: 700; color: #64748B; display: block; margin-bottom: 8px;">Update Production Status (Sends PO Notification):</label>
          <div style="display: flex; gap: 10px;">
            <button class="btn-primary" style="background:#12B76A; flex:1; justify-content:center;" onclick="closeModal(); window.setMemberScheduleStatus('${sched.id}', 'Finished');">
              <i class="fa-solid fa-check"></i> Finished
            </button>
            <button class="btn-secondary" style="color:#F79009; flex:1; justify-content:center;" onclick="closeModal(); window.openHoldReasonModal('${sched.id}');">
              <i class="fa-solid fa-hand"></i> Put On Hold
            </button>
          </div>
        </div>
      ` : ''}

      <!-- PO action button if finished and not assigned to QC -->
      ${isOwner && sched.status === 'Finished' && !sched.assignedToQC ? `
        <div style="margin-top: 16px;">
          <button class="btn-primary" style="background:#7A5AF8; width:100%; justify-content:center;" onclick="closeModal(); window.openAssignQCModal('${sched.id}');">
            <i class="fa-solid fa-shield-halved"></i> Assign Finished Block to QC Inspector
          </button>
        </div>
      ` : ''}
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Close</button>
    </div>
  `);
};

window.openRescheduleRequestModal = () => {
  openModal(`
    <div class="modal-header">
      <h3>Request Schedule Modification</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-group">
        <label>Reason for Request</label>
        <textarea rows="3" class="top-search-input">Need to shift afternoon conform by 1 hour to allow Houdini particle cache export.</textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Cancel</button>
      <button class="btn-primary" onclick="closeModal(); showToast('Reschedule request submitted to Project Owner', 'success');">Send Request to PO</button>
    </div>
  `);
};

window.openMemberModal = (memberId) => {
  const member = store.data.teamMembers.find(m => m.id === memberId);
  if (!member) return;

  openModal(`
    <div class="modal-header">
      <h3>Team Member Profile</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 16px;">
        <img src="${member.avatar}" style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover;" />
        <div>
          <h2 style="font-size: 18px; font-weight: 800; margin-bottom: 2px;">${member.name}</h2>
          <div style="font-size: 13px; color: #64748B;">${member.title} (${member.role})</div>
          <div style="font-size: 12px; color: #94A3B8; margin-top: 2px;">${member.location || 'Studio HQ'} • ${member.email}</div>
        </div>
      </div>
      <div style="background: #F8FAFC; padding: 14px; border-radius: 8px; margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 700; margin-bottom: 6px;">
          <span>Current Allocation</span>
          <span>${member.utilization}%</span>
        </div>
        <div class="utilization-bar-wrap" style="width: 100%; height: 8px;"><div class="utilization-fill" style="width: ${member.utilization}%;"></div></div>
      </div>
      <div>
        <label style="font-size: 12px; font-weight: 700; color: #64748B; display: block; margin-bottom: 6px;">Specialized Production Skillsets</label>
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
          ${member.skills.map(s => `<span class="pw-tag">${s}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Close</button>
      ${store.data.currentUser.role === 'Project Owner' ? `<button class="btn-primary" onclick="closeModal(); window.openScheduleModalForMember('${member.id}', '${member.name}');"><i class="fa-regular fa-calendar-plus"></i> Block Calendar Time</button>` : ''}
    </div>
  `);
};

window.openComposeMailModal = () => {
  const isOwner = store.data.currentUser.role === 'Project Owner';
  const defaultTo = isOwner ? 's.jenkins@nike.com' : 'owner@vertex.com';
  const defaultSubject = isOwner ? 'Project — 4K Preview Delivery & Review Schedule' : 'Task Update: Nike Aurora Social Cutdown VFX Pass';
  const defaultBody = isOwner ? `Hi Sarah,

We are delighted to report that our 3D motion pass has passed internal QC compliance checks. Attached are the milestone notes for Friday's executive review call.

Best regards,
${store.data.currentUser.name}
${store.data.currentUser.role} | Vertex` : `Hi Shalin,

I have completed the updated styleframing and color conform for the Nike Aurora 9:16 social cutdown pass. The revised EXR files are now available for QC review.

Best regards,
${store.data.currentUser.name}
Lead Motion Designer | Vertex`;

  openModal(`
    <div class="modal-header">
      <h3>${isOwner ? 'Compose New Client Email' : 'Compose New Email'}</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-group">
        <label>${isOwner ? 'To (Client / Recipient)' : 'To (Project Owner / Recipient)'}</label>
        <input type="email" id="mail-compose-to" value="${defaultTo}" class="top-search-input" />
      </div>
      <div class="form-group">
        <label>Subject</label>
        <input type="text" id="mail-compose-subject" value="${defaultSubject}" class="top-search-input" />
      </div>
      <div class="form-group">
        <label>Message</label>
        <textarea id="mail-compose-body" rows="6" class="top-search-input">${defaultBody}</textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Discard</button>
      <button class="btn-primary" onclick="window.confirmSendMail()"><i class="fa-solid fa-paper-plane"></i> Send Email</button>
    </div>
  `);
};

window.confirmSendMail = () => {
  const to = document.getElementById('mail-compose-to').value;
  const subject = document.getElementById('mail-compose-subject').value;
  const body = document.getElementById('mail-compose-body').value;

  store.sendEmail({
    recipient: to,
    subject: subject,
    snippet: body.substring(0, 90) + '...',
    body: body,
    attachments: [{ name: "Vertex_Aurora_Preview_Deck.pdf", size: "4.8 MB" }]
  });
  closeModal();
};

window.openReplyMailModal = (mailId) => {
  const mail = store.data.emails.find(e => e.id === mailId);
  if (!mail) return;

  openModal(`
    <div class="modal-header">
      <h3>Reply to ${mail.sender}</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div class="form-group">
        <label>To</label>
        <input type="text" value="${mail.senderEmail}" disabled class="top-search-input" />
      </div>
      <div class="form-group">
        <label>Subject</label>
        <input type="text" id="reply-mail-sub" value="RE: ${mail.subject}" class="top-search-input" />
      </div>
      <div class="form-group">
        <label>Response</label>
        <textarea id="reply-mail-body" rows="6" class="top-search-input">Hi ${mail.sender.split(' ')[0]},

Thank you for the detailed feedback. We've incorporated the notes into the timeline and our team is working on the final conforms.

Best regards,
${store.data.currentUser.name} | Vertex</textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn-secondary close-modal-btn">Cancel</button>
      <button class="btn-primary" onclick="window.confirmReplyMail('${mail.senderEmail}')"><i class="fa-solid fa-paper-plane"></i> Send Reply</button>
    </div>
  `);
};

window.confirmReplyMail = (recipientEmail) => {
  const sub = document.getElementById('reply-mail-sub')?.value || 'RE: Update';
  const body = document.getElementById('reply-mail-body')?.value || 'Thank you for your response.';

  store.sendEmail({
    recipient: recipientEmail,
    subject: sub,
    snippet: body.substring(0, 80) + '...',
    body: body,
    attachments: []
  });
  closeModal();
};

function openQuickActionOwnerModal() {
  openModal(`
    <div class="modal-header">
      <h3>Quick Action Menu (Project Owner)</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <button class="btn-secondary" style="padding: 16px; flex-direction: column; text-align: center; gap: 6px;" onclick="closeModal(); window.openCreateTaskModal();">
          <i class="fa-solid fa-list-check" style="font-size: 20px; color: #356AE6;"></i>
          <strong>Assign Task</strong>
        </button>
        <button class="btn-secondary" style="padding: 16px; flex-direction: column; text-align: center; gap: 6px;" onclick="closeModal(); window.openScheduleModal();">
          <i class="fa-regular fa-calendar-plus" style="font-size: 20px; color: #12B76A;"></i>
          <strong>Block Calendar</strong>
        </button>
        <button class="btn-secondary" style="padding: 16px; flex-direction: column; text-align: center; gap: 6px;" onclick="closeModal(); window.setAppRoute('deliverables');">
          <i class="fa-solid fa-box-archive" style="font-size: 20px; color: #F79009;"></i>
          <strong>Client Deliverables</strong>
        </button>
        <button class="btn-secondary" style="padding: 16px; flex-direction: column; text-align: center; gap: 6px;" onclick="closeModal(); window.openComposeMailModal();">
          <i class="fa-regular fa-envelope" style="font-size: 20px; color: #7A5AF8;"></i>
          <strong>Client Email</strong>
        </button>
      </div>
    </div>
  `);
}

function openQuickActionMemberModal() {
  openModal(`
    <div class="modal-header">
      <h3>Quick Actions (Production Member)</h3>
      <button class="icon-btn close-modal-btn"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="modal-body">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <button class="btn-secondary" style="padding: 16px; flex-direction: column; text-align: center; gap: 6px;" onclick="closeModal(); window.setAppRoute('calendar');">
          <i class="fa-regular fa-calendar-check" style="font-size: 20px; color: #12B76A;"></i>
          <strong>Update Calendar Status</strong>
        </button>
        <button class="btn-secondary" style="padding: 16px; flex-direction: column; text-align: center; gap: 6px;" onclick="closeModal(); window.setAppRoute('tasks');">
          <i class="fa-solid fa-list-check" style="font-size: 20px; color: #356AE6;"></i>
          <strong>View My Tasks</strong>
        </button>
        <button class="btn-secondary" style="padding: 16px; flex-direction: column; text-align: center; gap: 6px;" onclick="closeModal(); window.openRescheduleRequestModal();">
          <i class="fa-regular fa-clock" style="font-size: 20px; color: #F79009;"></i>
          <strong>Request Reschedule</strong>
        </button>
        <button class="btn-secondary" style="padding: 16px; flex-direction: column; text-align: center; gap: 6px;" onclick="closeModal(); window.setAppRoute('messages');">
          <i class="fa-regular fa-comments" style="font-size: 20px; color: #7A5AF8;"></i>
          <strong>Teams Chat</strong>
        </button>
      </div>
    </div>
  `);
}

window.assignQCReworkToMember = (delivId, memberId, memberName) => {
  const deliv = store.data.deliverables.find(d => d.id === delivId);
  const member = store.data.teamMembers.find(m => m.id === memberId) || store.data.teamMembers[1];

  if (deliv) {
    deliv.reworkAssigned = true;
    deliv.dispatchStatus = 'Assigned Rework';
    deliv.reworkAssignedTo = member.name;

    // Add task for Krishnakanth
    store.data.tasks.unshift({
      id: 'task-rework-' + Date.now(),
      projectId: deliv.projectId,
      projectName: deliv.projectName,
      title: `[QC Rework] ${deliv.title}`,
      assigneeId: member.id,
      assigneeName: member.name,
      status: 'Reworks Assigned',
      priority: 'High',
      startDate: '2026-09-05',
      dueDate: deliv.clientDeadline,
      description: deliv.reworkNotes || deliv.comment,
      progress: 30,
      commentsCount: 2,
      attachmentsCount: 1
    });

    // Notify the member
    store.addNotification({
      title: `• QC Rework Assigned: ${deliv.projectName}`,
      message: `Project Owner routed QC correction notes for "${deliv.title}" to you. Due by ${deliv.clientDeadline}.`,
      type: 'task',
      target: 'tasks',
      recipientId: member.id,
      recipientRole: 'Production Member',
      assigneeId: member.id
    });

    store.save();
    store.notify();
    showToast(`QC Feedback & Rework assigned to ${member.name}! Task added to their board.`, 'success');
  }
};

window.quickAssignQCFromNotif = (notifId, schedId) => {
  const notif = store.data.notifications.find(n => n.id === notifId);
  if (notif) {
    notif.read = true;
    notif.qcAssigned = true;
  }
  store.assignScheduleToQC(schedId, 'Marcus Vance (QC Lead)');
  document.getElementById('notif-menu-dropdown')?.classList.add('hidden');
};

window.handleNotifClick = (notifId) => {
  const notif = store.data.notifications.find(n => n.id === notifId);
  if (notif) {
    notif.read = true;
    store.save();
    store.notify();
    if (notif.target) {
      store.setRoute(notif.target);
    }
  }
  document.getElementById('notif-menu-dropdown')?.classList.add('hidden');
};

window.markAllNotifsRead = () => {
  store.data.notifications.forEach(n => n.read = true);
  store.save();
  showToast('All notifications marked as read', 'info');
};

window.resetDemoState = () => {
  store.resetToInitialState();
};

window.switchRoleDemo = () => {
  if (store.data.currentUser.role === 'Project Owner') {
    store.login('Production Member', 'member@vertex.com');
  } else {
    store.login('Project Owner', 'owner@vertex.com');
  }
};

window.logoutApp = () => {
  store.logout();
};

// Start application
store.subscribe(() => renderApp());
renderApp();
