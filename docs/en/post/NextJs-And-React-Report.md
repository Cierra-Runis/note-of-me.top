---
date: '2024-03-28T13:52:05+08:00'
id: DZXTHU
---

# Next.js and React Usage Report

The usage report series is breaking new ground. Today's topic is [Next.js](https://nextjs.org/docs) 14. Why 14? Because that's the version I started learning with, so quit yelling.

Let me start with an introduction. On its latest website, Next.js calls itself "The React Framework for the Web". I remember it used to also carry the title "for production". Anyway, it's a framework, and it has thoughtfully considered every aspect of development for you.

Oh right, maybe I should introduce [React](https://react.dev/learn) too. It describes itself as a "JavaScript library". The way I see it, it turns what used to be imperative JavaScript operations into much more concise declarative components, making components more reusable.

Yes, our university courses taught us to manipulate HTML elements with [jQuery](https://jquery.com), but how is this thing still not dead? Isn't it exhausting? Isn't it an antique?

Also, what React manipulates is [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction) nodes. With the `<Link>` component, "navigating to another page" no longer really navigates; instead, the current page is updated with the newly fetched information. Put intuitively, the spinning refresh icon in the top-left corner of the browser no longer appears, which makes single-page applications possible.

Do I also need to explain what a [single-page application](https://developer.mozilla.org/en-US/docs/Glossary/SPA) is (?).

## Very Good Routing

A major benefit of Next.js is its file-system-based routing, which does away with React's original approach of registering routes. Then there's the dynamic routing it provides.

I won't go into detail, but I should make one thing clear: even though [React Native](https://reactnative.dev) also has file-system-based dynamic routing, I still won't like React Native. Mobile is mobile and the web is the web. If you really love the web way of doing things that much, you might as well just run a web page in a WebView and be done with it.

## Component Design

Next.js is a framework for React, so every UI library developed for React can be used in Next.js (unlike a certain React Native (pointing-fingers.jpg)).

When I entered a competition with the great Xie, we used [Joy UI](https://mui.com/joy-ui/getting-started) from [MUI](https://mui.com). But React's ecosystem is too vast to stick to Joy UI, so I switched to [NextUI](https://nextui.org/docs/components/avatar) and [Ant Design](https://ant.design/components/overview). The former has nothing to do with Vercel, the company behind Next.js, though its UI looks very similar; the latter is developed by Ant Group.

When using other people's components, you can basically just follow their docs, and the props they provide are usually enough.

But we still write a bit of styling ourselves, and here I have to mention [Tailwind CSS](https://tailwindcss.com).

## Modifying Components

Inline styles get extremely verbose when configured through the `style` attribute. Tailwind CSS improves this greatly, and has better support for responsiveness - for example, responding to screen size, dark mode, and print state.

Not to mention external CSS files, which I don't like.

## Server Components and Client Components

I've watched tutorials on this, but the approach in them predates Next.js 14, and I still don't understand it very clearly. Often I only catch on when an error tells me to use `"use client"`.

I need to look into this some more.

> [!TIP] 2025-01-05 18:48:20 Addendum
>
> Minecraft also has server-side mods and client-side mods, and the server can't call APIs that only the client has. By analogy, anything that depends on the user's browser should use `"use client"`

## State Management and Hooks

React itself comes with [state management](https://react.dev/learn/passing-data-deeply-with-context) and some simple [Hooks](https://react.dev/reference/react/hooks). When learning Flutter, I picked up some understanding of Flutter's own built-in [state management](https://api.flutter.dev/flutter/widgets/InheritedWidget-class.html), which also uses `context` to look upward for state held by a root component, and of the Hooks in the [flutter_hooks](https://pub.dev/packages/flutter_hooks) package. Or rather, Flutter and flutter_hooks themselves learned a lot from React. So I already had a rough idea of React's state management and Hooks.

Going deeper still comes down to building projects. It's fine not to understand the principles, but you can't very well not know how to use it, can you - although they might ask about it in interviews too.

Just as Flutter has state management solutions from its community, React has others as well - [Redux](https://redux.js.org) (the Flutter community actually has a [package of the same name](https://pub.dev/packages/redux)), but I don't know how to use it.

And according to the great Xie, it's too complicated, and I was recommended [zustand](https://github.com/pmndrs/zustand) instead. I'll give them all a look when the time comes.

As for Hooks, I don't quite understand what `useEffect` is for; `useState` feels like enough - I saw that one use of `useEffect` is network requests, but I've clearly found a far more badass Hook - [useSWR](https://swr.vercel.app/docs/getting-started), which was also created by the same team behind Next.js.

This thing is really, really useful.

## Conclusion

The combination of Next.js and React is very well suited to web development. I may do a comparison between them when I learn [Vue](https://vuejs.org) later, so there will definitely be a second installment of this report.
