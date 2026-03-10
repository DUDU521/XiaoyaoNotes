import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/XiaoyaoNotes/blog',
    component: ComponentCreator('/XiaoyaoNotes/blog', 'bbd'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/archive',
    component: ComponentCreator('/XiaoyaoNotes/blog/archive', '7aa'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/authors',
    component: ComponentCreator('/XiaoyaoNotes/blog/authors', 'd8e'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/XiaoyaoNotes/blog/authors/all-sebastien-lorber-articles', 'b5a'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/authors/yangshun',
    component: ComponentCreator('/XiaoyaoNotes/blog/authors/yangshun', 'ce7'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/first-blog-post',
    component: ComponentCreator('/XiaoyaoNotes/blog/first-blog-post', '4cd'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/long-blog-post',
    component: ComponentCreator('/XiaoyaoNotes/blog/long-blog-post', 'e89'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/mdx-blog-post',
    component: ComponentCreator('/XiaoyaoNotes/blog/mdx-blog-post', '82e'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/tags',
    component: ComponentCreator('/XiaoyaoNotes/blog/tags', '029'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/tags/docusaurus',
    component: ComponentCreator('/XiaoyaoNotes/blog/tags/docusaurus', 'd08'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/tags/facebook',
    component: ComponentCreator('/XiaoyaoNotes/blog/tags/facebook', '88f'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/tags/hello',
    component: ComponentCreator('/XiaoyaoNotes/blog/tags/hello', '322'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/tags/hola',
    component: ComponentCreator('/XiaoyaoNotes/blog/tags/hola', 'd59'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/blog/welcome',
    component: ComponentCreator('/XiaoyaoNotes/blog/welcome', '675'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/markdown-page',
    component: ComponentCreator('/XiaoyaoNotes/markdown-page', 'b65'),
    exact: true
  },
  {
    path: '/XiaoyaoNotes/docs',
    component: ComponentCreator('/XiaoyaoNotes/docs', 'ada'),
    routes: [
      {
        path: '/XiaoyaoNotes/docs',
        component: ComponentCreator('/XiaoyaoNotes/docs', 'e56'),
        routes: [
          {
            path: '/XiaoyaoNotes/docs',
            component: ComponentCreator('/XiaoyaoNotes/docs', '1b1'),
            routes: [
              {
                path: '/XiaoyaoNotes/docs/code/examples',
                component: ComponentCreator('/XiaoyaoNotes/docs/code/examples', '6ba'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/intro',
                component: ComponentCreator('/XiaoyaoNotes/docs/intro', 'c3d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/pitfalls/common-pitfalls',
                component: ComponentCreator('/XiaoyaoNotes/docs/pitfalls/common-pitfalls', '6bb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/XiaoyaoNotes/docs/tutorial-basics/congratulations', 'd3a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/XiaoyaoNotes/docs/tutorial-basics/create-a-blog-post', '6d6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/XiaoyaoNotes/docs/tutorial-basics/create-a-document', 'ff9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/XiaoyaoNotes/docs/tutorial-basics/create-a-page', '0e5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/XiaoyaoNotes/docs/tutorial-basics/deploy-your-site', 'b0e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/XiaoyaoNotes/docs/tutorial-basics/markdown-features', '493'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/XiaoyaoNotes/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/XiaoyaoNotes/docs/tutorial-extras/manage-docs-versions', '5fb'),
                exact: true
              },
              {
                path: '/XiaoyaoNotes/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/XiaoyaoNotes/docs/tutorial-extras/translate-your-site', '101'),
                exact: true
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/XiaoyaoNotes/',
    component: ComponentCreator('/XiaoyaoNotes/', '78c'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
