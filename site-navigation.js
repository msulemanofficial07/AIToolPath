(function () {
  var groups = [
    {
      label: "Blog",
      sections: [
        {
          title: "Categories",
          links: [
            ["AI tools for students", "best-ai-tools-for-students.html"],
            ["AI tools for freelancers", "best-ai-tools-for-freelancers.html"],
            ["AI for research", "best-ai-for-research.html"],
            ["AI coding assistants", "best-ai-coding-assistants.html"],
            ["AI marketing tools", "ai-marketing-tools.html"],
            ["AI image tools", "top-ai-tools.html#canva"],
            ["AI video tools", "top-ai-tools.html#runway"],
            ["AI voice tools", "top-ai-tools.html#elevenlabs"]
          ]
        },
        {
          title: "Guides",
          links: [
            ["Top 15 AI tools", "top-ai-tools.html"],
            ["Top 5 AI tools", "index.html#top-recommendations"],
            ["ChatGPT review", "chatgpt-review.html"],
            ["Claude review", "claude-review.html"],
            ["Google Gemini review", "gemini-review.html"],
            ["Perplexity review", "perplexity-review.html"],
            ["DeepSeek review", "deepseek-review.html"]
          ]
        },
        {
          title: "Trending now",
          linkClass: "mega-menu-link mega-menu-trending",
          links: [
            ["ChatGPT vs Claude", "chatgpt-vs-claude.html"],
            ["Perplexity vs Gemini", "perplexity-vs-gemini-research.html"],
            ["Claude vs GitHub Copilot", "claude-vs-github-copilot-coding.html"],
            ["Compare AI tools", "compare.html"]
          ]
        }
      ],
      footer: ["See all posts", "top-ai-tools.html"]
    },
    {
      label: "AI Tools",
      sections: [
        {
          title: "Start exploring",
          links: [
            ["Browse the tool finder", "index.html#find-tool"],
            ["Top 5 recommendations", "index.html#top-recommendations"],
            ["Top 15 AI tools", "top-ai-tools.html"]
          ]
        },
        {
          title: "By category",
          links: [
            ["Image tools", "top-ai-tools.html#canva"],
            ["Video tools", "top-ai-tools.html#runway"],
            ["Voice tools", "top-ai-tools.html#elevenlabs"],
            ["Coding tools", "best-ai-coding-assistants.html"],
            ["Research tools", "best-ai-for-research.html"],
            ["Marketing tools", "ai-marketing-tools.html"]
          ]
        },
        {
          title: "Reviews",
          links: [
            ["ChatGPT", "chatgpt-review.html"],
            ["Claude", "claude-review.html"],
            ["Google Gemini", "gemini-review.html"],
            ["Perplexity", "perplexity-review.html"],
            ["DeepSeek", "deepseek-review.html"]
          ]
        }
      ]
    },
    {
      label: "Compare",
      sections: [
        {
          title: "Compare AI tools",
          links: [
            ["Open the comparison tool", "compare.html"],
            ["ChatGPT vs Claude", "chatgpt-vs-claude.html"],
            ["Perplexity vs Gemini for research", "perplexity-vs-gemini-research.html"],
            ["Claude vs GitHub Copilot for coding", "claude-vs-github-copilot-coding.html"]
          ]
        }
      ]
    },
    {
      label: "About",
      sections: [
        {
          title: "Best AI Tool Path",
          links: [
            ["About the site", "about.html"],
            ["Editorial policy", "editorial-policy.html"],
            ["Affiliate and advertising disclosure", "affiliate-disclosure.html"],
            ["Privacy", "privacy.html"]
          ]
        }
      ]
    }
  ];

  function addLinks(parent, links, className) {
    links.forEach(function (item) {
      var link = document.createElement("a");
      link.href = item[1];
      link.textContent = item[0];
      if (className) link.className = className;
      parent.appendChild(link);
    });
  }

  function addSections(parent, sections, headingClass, linksClass) {
    sections.forEach(function (section) {
      var column = document.createElement("section");
      var heading = document.createElement("h2");
      heading.textContent = section.title;
      if (headingClass) heading.className = headingClass;
      column.appendChild(heading);
      addLinks(column, section.links, section.linkClass || linksClass);
      parent.appendChild(column);
    });
  }

  var nav = document.querySelector(".nav-links");
  if (nav) {
    nav.replaceChildren();
    groups.forEach(function (group) {
      var dropdown = document.createElement("details");
      dropdown.className = "nav-dropdown";

      var summary = document.createElement("summary");
      summary.textContent = group.label;
      dropdown.appendChild(summary);

      var panel = document.createElement("div");
      panel.className = "mega-menu mega-menu-" + group.sections.length;
      addSections(panel, group.sections, "mega-menu-heading", "mega-menu-link");
      if (group.footer) {
        var footerLink = document.createElement("a");
        footerLink.href = group.footer[1];
        footerLink.className = "mega-menu-footer";
        footerLink.textContent = group.footer[0];
        panel.appendChild(footerLink);
      }
      dropdown.appendChild(panel);
      nav.appendChild(dropdown);
    });
  }

  var menuBody = document.querySelector(".site-drawer-body, .drawer-body");
  if (menuBody) {
    var siteMenu = menuBody.classList.contains("site-drawer-body");
    var linkClass = siteMenu ? "site-drawer-link" : "drawer-link";
    var groupClass = siteMenu ? "site-drawer-group" : "drawer-group";
    var linksClass = siteMenu ? "site-drawer-links" : "drawer-group-links";
    var headingClass = siteMenu ? "site-drawer-section" : "drawer-section";

    menuBody.replaceChildren();
    addLinks(menuBody, [["Home", "index.html"]], linkClass);
    groups.forEach(function (group) {
      var details = document.createElement("details");
      details.className = groupClass;

      var summary = document.createElement("summary");
      summary.textContent = group.label;
      details.appendChild(summary);

      group.sections.forEach(function (section) {
        var heading = document.createElement("strong");
        heading.className = headingClass;
        heading.textContent = section.title;
        details.appendChild(heading);

        var sectionLinks = document.createElement("div");
        sectionLinks.className = linksClass;
        addLinks(sectionLinks, section.links);
        details.appendChild(sectionLinks);
      });

      menuBody.appendChild(details);
    });
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest(".nav-dropdown")) return;
    document.querySelectorAll(".nav-dropdown[open]").forEach(function (dropdown) {
      dropdown.removeAttribute("open");
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".nav-dropdown[open]").forEach(function (dropdown) {
      dropdown.removeAttribute("open");
    });
  });
})();
