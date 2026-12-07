// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "post-presenting-my-spaceflight-immunity-research-at-sccur-and-asgsr",
        
          title: "Presenting my spaceflight immunity research at SCCUR and ASGSR",
        
        description: "what I learned from presenting my research on the spleen in space at two conferences",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/presenting-at-sccur-and-asgsr/";
          
        },
      },{id: "post-from-snp-reach-to-the-stanford-neurodiversity-summit",
        
          title: "From SNP-REACH to the Stanford Neurodiversity Summit",
        
        description: "how my team&#39;s summer project, Project Ignite, made it to the Stanford Neurodiversity Summit",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/snp-reach-to-stanford-neurodiversity-summit/";
          
        },
      },{id: "post-what-getting-my-wisdom-teeth-out-taught-me-about-anesthesia",
        
          title: "What getting my wisdom teeth out taught me about anesthesia",
        
        description: "a small pouch of liquid knocked me out completely",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/what-anesthesia-taught-me/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%65%72%69%6E.%6D%61%72%69%61.%6A%6F%68%6E%73%6F%6E+%77%65%62%73%69%74%65@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/erin-mj", "_blank");
        },
      },{
        id: 'social-youtube',
        title: 'YouTube',
        section: 'Socials',
        handler: () => {
          window.open("https://youtube.com/@erinjohnson3843", "_blank");
        },
      },{
        id: 'social-instagram',
        title: 'Instagram',
        section: 'Socials',
        handler: () => {
          window.open("https://instagram.com/erin.m.johnson_", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
