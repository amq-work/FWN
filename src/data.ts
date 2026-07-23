import { Initiative, Testimonial, Update, GalleryItem, Milestone, Event } from './types';

export const INITIATIVES: Initiative[] = [
  {
    id: 'food-drives',
    title: 'Food Security Drives',
    category: 'food',
    description: 'Providing nourishing meals and comprehensive dry-ration packages to daily-wage workers and families facing acute food insecurity.',
    fullStory: 'Falah Network’s food drives began in the early winter of 2024. Seeing the struggle of local laborers during the seasonal layoffs, our group of women volunteers pooled personal savings to distribute hot meals. Today, this has grown into a highly organized ration grid. We source grains, cooking oils, and pulses directly from local farmers to support local livelihoods, package them at our hub, and distribute them to pre-mapped families under a strict framework of dignity—ensuring no queues or public displays of receiving aid.',
    icon: 'Apple',
    image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Hot Meals Served', value: '18,400+' },
      { label: 'Ration Packs Delivered', value: '3,200+' },
      { label: 'Families Supported', value: '450+' }
    ],
    completedCount: 42
  },
  {
    id: 'water-drives',
    title: 'Clean Water Initiatives',
    category: 'water',
    description: 'Installing robust manual hand pumps and deploying high-capacity community water filtration buckets in dry, low-income pockets.',
    fullStory: 'Water is life, but in several surrounding semi-urban blocks, women and children spend up to three hours a day hauling heavy canisters from contaminated ponds. Our Clean Water Initiative focuses on installing deep-bore manual hand pumps that access pristine underground aquifers. Additionally, we distribute household-level gravity filters that require zero electricity. Each water well is maintained by a local female-led sub-committee trained in basic plumbing, guaranteeing the source remains active for decades.',
    icon: 'Droplet',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Hand Pumps Installed', value: '28' },
      { label: 'Gravity Filters Given', value: '1,400+' },
      { label: 'People Accessing Water', value: '9,500+' }
    ],
    completedCount: 28
  },
  {
    id: 'family-support',
    title: 'Family Ration & Medical Aid',
    category: 'family',
    description: 'Sustained financial sponsorships, rent subsidies, emergency medical grants, and educational assistance to female-led households.',
    fullStory: 'Falah Network believes in addressing the root causes of domestic vulnerability. When a household loses its primary earner, the ripple effects can force young children to drop out of school. Through our Family Support program, we provide direct, confidential bank transfers for rent subsidies, fund critical surgeries, and buy school uniforms and books. Each family is paired with a mentor from Falah who checks on their well-being monthly, helping them transition from acute emergency to stable self-reliance.',
    icon: 'Heart',
    image: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Active Sponsored Families', value: '120+' },
      { label: 'Emergency Medical Grants', value: '84' },
      { label: 'Children Kept in School', value: '210+' }
    ],
    completedCount: 15
  },
  {
    id: 'old-age-visits',
    title: 'Old-Age Home Partnerships',
    category: 'visits',
    description: 'Monthly physical visits, emotional companionship, provision of fresh linens, hygiene supplies, and specialist medical checkups.',
    fullStory: 'Our old-age home visits are built around the concept of "active presence." We noticed that while elder-care facilities receive basic government grain rations, what residents crave most is warm human connection and specialized care. Once a month, our team visits local senior care homes. We bring a team of volunteer geriatric doctors, provide fresh premium beddings and hygiene kits, and organize interactive sessions including music, storytelling, and baking. We ensure that our elders feel valued, heard, and never forgotten.',
    icon: 'Users',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Elder Homes Supported', value: '6' },
      { label: 'Seniors Accompanied', value: '280+' },
      { label: 'Interactive Care Hours', value: '1,200+' }
    ],
    completedCount: 36
  },
  {
    id: 'orphanage-visits',
    title: 'Orphanage Support & Laughter Days',
    category: 'visits',
    description: 'Weekly educational mentoring, interactive science-fair setups, holiday clothing distributions, and mental health check-ins.',
    fullStory: 'Children in shelters deserve more than just shelter—they deserve childhood. Our weekly visits to regional orphanages are structured around interactive learning and play. Rather than simple hand-outs, we lead specialized workshop programs: basic coding on donated laptops, creative canvas painting, and reading clubs. We also track each child’s mental development, partnering with pediatric psychologists to offer counseling, and distribute tailored winter clothing, and school bags to spark anticipation for the school year.',
    icon: 'Smile',
    image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=800',
    stats: [
      { label: 'Shelters Mentored', value: '11' },
      { label: 'Weekly Students', value: '340+' },
      { label: 'School Bags Gifted', value: '550+' }
    ],
    completedCount: 52
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: "Their monthly visits bring back life into our quiet hallways. Falah's young women don't just hand over medicine kits; they pull up chairs, brew tea, and listen to our old stories like we are their actual parents. It is the gift of presence that heals.",
    name: "Amna Karim",
    role: "Resident",
    location: "Saddar Golden Years Home",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
    initiativeName: "Old-Age Home Partnerships"
  },
  {
    id: 't-2',
    quote: "Being a volunteer with Falah has completely re-centered my life. It is an organization entirely driven by practical transparency. We know exactly where every bag of flour goes, and we physically help map out vulnerable households with absolute respect.",
    name: "Fatima Sheikh",
    role: "Volunteer Lead",
    location: "Central District Hub",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
    initiativeName: "Clean Water Initiatives"
  },
  {
    id: 't-3',
    quote: "When our breadwinner passed away, we thought my three children would have to leave school to work. Falah Network came as an answer to our prayers. They quietly took over school tuition fees, delivered dry rations monthly, and preserved our family's dignity.",
    name: "Zainab Malik",
    role: "Mother of Three",
    location: "Korangi Colony",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    initiativeName: "Family Ration & Medical Aid"
  },
  {
    id: 't-4',
    quote: "What sets Falah Network apart is their detailed reporting and tracking. Every single dollar we sponsor for water hand pumps is documented with geo-location pins, water quality laboratory test reports, and photos of the local female-led committee in charge.",
    name: "Bilal Khan",
    role: "Impact Partner",
    location: "BK Foundation",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    initiativeName: "Food Security Drives"
  }
];

export const UPDATES: Update[] = [
  {
    id: 'up-1',
    date: 'July 15, 2026',
    title: 'Sukkur Water Reservoir Project Reaches Completion',
    content: 'We are thrilled to report that our clean water campaign in the outskirts of Sukkur has successfully installed 5 deep-bore manual pumps and distributed 250 heavy-duty filter buckets. Through a series of workshops led by local volunteer plumbers, 15 local women are now fully certified to maintain these pumps, securing safe drinking water for over 300 neighboring households.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600',
    category: 'water',
    readTime: '3 min read'
  },
  {
    id: 'up-2',
    date: 'June 28, 2026',
    title: 'Summer Food Security Camps Deliver 1,200 Dry Parcels',
    content: 'Over two consecutive weekends, Falah volunteers packed and delivered 1,200 dry ration parcels to low-income blocks. Each box is packed with high-quality rice, hand-milled wheat flour, organic pulses, iodine salt, and essential cooking oil. Thanks to our partnership with local transport operators, all packages were delivered directly to doorstep maps in the quiet early hours.',
    image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=600',
    category: 'food',
    readTime: '4 min read'
  },
  {
    id: 'up-3',
    date: 'May 14, 2026',
    title: 'Laughter Day at Sweet Haven Shelter',
    content: 'Our education and mental health teams visited Sweet Haven shelter for our quarterly "Laughter Day." Volunteers set up interactive science stations, taught watercolor mixing, and played team-building basketball games with the children. We also distributed 120 custom-fitted sports sneakers and educational kits packed with colored pencils and math modules.',
    image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=600',
    category: 'visits',
    readTime: '3 min read'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Fresh Ration Packing at Falah Hub',
    description: 'Volunteers working together in our central workshop to ensure precision, hygienic sealing, and transparent batch tracking of flour and rice.',
    image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=600',
    category: 'food',
    date: 'July 2026'
  },
  {
    id: 'g-2',
    title: 'Installing Pump No. 24 in Clifton Goth',
    description: 'Clean drinking water gushes out for the first time as children and elder residents look on with radiant smiles of relief.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600',
    category: 'water',
    date: 'June 2026'
  },
  {
    id: 'g-3',
    title: 'Art Class with Volunteers',
    description: 'Young boys and girls at the regional shelter show off their custom acrylic canvases representing their dreams and hometown sights.',
    image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=600',
    category: 'visits',
    date: 'May 2026'
  },
  {
    id: 'g-4',
    title: 'Companion Chats at Saddar Home',
    description: 'One of our volunteer nursing students sitting beside Amna Karim, sharing a laugh during our weekly medical-companionship check.',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=600',
    category: 'visits',
    date: 'April 2026'
  },
  {
    id: 'g-5',
    title: 'Direct Dignity Delivery Service',
    description: 'Loading electric delivery vans with customized family packages, structured to prevent public distribution lines.',
    image: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=600',
    category: 'family',
    date: 'March 2026'
  },
  {
    id: 'g-6',
    title: 'Tube Well Clean Water Test',
    description: 'Our environmental engineers testing the chemical purity and heavy metal content of our newly installed deep hand pump.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    category: 'water',
    date: 'February 2026'
  },
  {
    id: 'g-7',
    title: 'Community Meal & Ration Drive',
    description: 'Volunteers distributing warm meals and essential dry ration kits to families in outlying rural blocks.',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=600',
    category: 'food',
    date: 'January 2026'
  }
];

export const MILESTONES: Milestone[] = [
  {
    id: 'm-1',
    year: '2024',
    title: 'Network Founded',
    description: 'Falah Network was established by six passionate women determined to introduce structure, complete transparent reporting, and dignity to community aid.'
  },
  {
    id: 'm-2',
    year: '2024',
    title: 'First Water Well Installed',
    description: 'Completed our first manual pump in Goth Arab, removing a daily 3-kilometer water hauling trek for sixty schoolgirls.'
  },
  {
    id: 'm-3',
    year: '2025',
    title: 'Active Family Sponsor Grid',
    description: 'Scaled up our regular support network to cover monthly medical and school tuition sponsorships for over 80 vulnerable homes.'
  },
  {
    id: 'm-4',
    year: '2025',
    title: 'Senior companion Cycles Launched',
    description: 'Partnered with two regional old-age homes to provide weekly interactive geriatric companion care hours and monthly supplies.'
  },
  {
    id: 'm-5',
    year: '2026',
    title: 'Physical Packing Hub Setup',
    description: 'Opened our central packaging hub, equipped with clean-seal batching machines, enabling volunteers to process 500 ration packs a day.'
  }
];

export const UPCOMING_EVENTS: Event[] = [
  {
    id: 'e-1',
    title: 'Bulk Ration Pack & Seal Morning',
    date: 'August 1, 2026',
    time: '09:00 AM - 01:00 PM',
    location: 'Falah Central Hub, Block C',
    seatsLeft: 18,
    totalSeats: 30,
    description: 'Join us to measure, double-bag, and seal dry-rations for our upcoming mid-month suburb camps. Energetic, organized minds are highly welcome!',
    image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'e-2',
    title: 'Pump Installation & Safety Workshop',
    date: 'August 12, 2026',
    time: '11:00 AM - 04:00 PM',
    location: 'District 4 Community Ground',
    seatsLeft: 8,
    totalSeats: 15,
    description: 'Learn the fundamentals of deep-bore water maintenance, aquifer testing, and basic pump repair from our master plumbers. Perfect for practical minds.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'e-3',
    title: 'Storytelling & Tea with Senior Friends',
    date: 'August 23, 2026',
    time: '02:00 PM - 06:00 PM',
    location: 'Saddar Golden Years Home',
    seatsLeft: 12,
    totalSeats: 20,
    description: 'Spend an afternoon serving fresh home-baked cakes, preparing warm cardamom tea, and listing the wonderful histories of our elder friends.',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=400'
  }
];
