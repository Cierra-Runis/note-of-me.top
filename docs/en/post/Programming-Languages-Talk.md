---
date: '2025-09-14T00:05:13+08:00'
id: BXMDGI
---

# Rambling About Programming Languages

Hello everyone, today here's something you all want to see.

There are many programming languages in the world, each with its own strengths and weaknesses, and each suited to different scenarios. In China, C is usually chosen as the introductory language for teaching, followed by Java, Python, and so on. Having written code for this long and dealt with quite a few languages, I do have some thoughts, which I'll share here. Note that this article is a ramble, so the writing is fairly loose.

I became interested in programming in middle school, so I bought the book _C Language: From Beginner to Master_ (《C 语言从入门到精通》) - and after writing Hello World, I never opened it again. I guess I was just too young and couldn't think well enough yet, and the textbook itself was outdated. It's hard for me to say exactly where it was outdated, but most textbooks in China always lag badly behind real-world production, as everyone can plainly see. As for development tools, the book recommended Visual Studio 6.0. Good lord, what a relic.

Back to C itself, let me now talk about some of its shortcomings. Yes, I don't actually like C. It may be called a high-level language, but it really is too close to the metal, and I feel it isn't quite "high-level" enough.

## Strings

In C, strings are defined like this:

```C
char s[6] = {'H', 'e', 'l', 'l', 'o', '\0'}; // Define a string of length 6
char s2[5] = {'H', 'e', 'l', 'l', 'o'};      // Define a string of length 5, not terminated with '\0'
```

When I was learning C, I already felt that handling strings was just too much trouble. C has no dedicated string type. A string is really just a character array, with a special null character `\0` at the end to mark where it stops. Why? Because C allows out-of-bounds array access, and without `\0` there's no way to know where the string ends.

Let's compare it with an example that simulates a string using a `list` in Python:

```Python
s = ['H', 'e', 'l', 'l', 'o']                # Define a string of length 5
```

If we access the sixth element `s[5]{:py}`, Python raises an `IndexError` exception telling us the index is out of range. In C, accessing `s[5]{:c}` tells us the string should end there, while accessing `s2[5]{:c}` is straight-up [undefined behavior](https://en.wikipedia.org/wiki/Undefined_behavior), which may well lead to security vulnerabilities and crashes.

The YouTube video [The worst programming language of all time](https://www.youtube.com/watch?v=7fGB-hjc2Gc) trashes C++ for two whole hours. I'm dying of laughter.

In fact, as [The Rust Programming Language](https://doc.rust-lang.org/stable/book/ch08-02-strings.html#strings-are-not-so-simple) says, strings are not so simple. You also have to deal with encodings, Unicode, and so on. I doubt there are many people who have never run into a pile of garbled text.

## Modifying Arguments Passed In

Conclusion first: I'm firmly against modifying values that are passed in. It's neither intuitive nor safe, and it goes against the basic principles of functional programming.

```TypeScript
export const authOptions: NextAuthOptions = {
  callbacks: {
    jwt({ token, user }) {
      // The arguments user, account, profile and isNewUser are only passed the first time this callback is called on a new session,
      // after the user signs in. In subsequent calls, only token will be available.
      // token : The current JSON Web Token
      // user : The user object returned by the callback for the session (only available on first sign in)
      if (user) {
        token = { ...token, ...user };
      }
      return token;
    },

    session({ session, token }) {
      if (session.user == undefined) {
        session.user = {};
        session.user.name = token.name;
      } else {
        session.user.name = token.name;
      }
      session.step = token.step;
      session.secretCode = token.secretCode;
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      session.mfaSession = token.mfaSession;
      return session;
    },
  },
};
```

In C, there are two ways to pass arguments: by value and by pointer. Passing by value is fine, since at least it doesn't affect the original data. But passing by pointer is trouble: you never know whether a function will secretly modify the arguments you pass in.

```C
void mysterious_function(int *arr, int size) {
    // What does this function do?
    // Will it modify the contents of the array?
    // You only find out by reading the implementation!
}
```

The problems this design brings are obvious:

1. Poor readability: you can't tell from the call alone whether an argument will be modified
2. Hard to debug: when data is modified unexpectedly, it's hard to trace which function did it
3. Rampant side effects: functions are no longer pure, but "black boxes" full of side effects

What's worse, C has no strict enforcement through the `const` keyword (in early versions), nor any explicit markers for input and output parameters. You get hold of a function, and you have absolutely no idea what it will do to your data.

## undefined or null?

In JavaScript/TypeScript, we have `undefined` and `null`. What exactly is the difference between them? I've never been able to figure it out since I first touched JavaScript/TypeScript.

It wasn't until I got to know the `Map` data structure that I discovered the difference between the two when getting values:

## The Awful NullPointerException

In Java, `NullPointerException` (NPE for short) is one of the most common runtime errors. An NPE usually occurs when you try to access a member or method of an object that is `null`.

```Java
String str = null;
int length = str.length(); // This will throw a NullPointerException
```

The problem with NPEs is that they're usually only discovered at runtime, which makes debugging very difficult. Worse still, an NPE can occur anywhere in a program, causing it to crash or behave unpredictably.

## Early Return

I'll just take a piece of [real code](https://github.com/vuejs/vitepress/issues/3093#issuecomment-2840860942) and post my revised version after it. Look at the difference yourself and you'll get it.

Original:

```TypeScript
export const inlineHighlightPlugin = (md) => {
  const codeRender = md.renderer.rules.code_inline;
  md.renderer.rules.code_inline = (...args) => {
    const [tokens, idx, options] = args;
    const token = tokens[idx];
    if (token.attrs == null) {
      return codeRender(...args);
    } else {
      const lang = token.attrs[0][0];
      if (options.highlight) {
        const htmlStr = options.highlight(token.content, lang, '');
        return htmlStr
          .replace(/^<pre class="/, '<span class="inline-code-highlight ')
          .replace(/<\/pre>$/, '</span>');
      } else {
        return codeRender(...args);
      }
    }
  };
};
```

Revised:

```TypeScript
export const inlineHighlightPlugin = (md) => {
  const codeRender = md.renderer.rules.code_inline;
  md.renderer.rules.code_inline = (...args) => {
    const [tokens, idx, options] = args;
    const token = tokens[idx];
    if (token.attrs == null || !options.highlight) return codeRender(...args);
    const lang = token.attrs[0][0];
    const htmlStr = options.highlight(token.content, lang, '');
    return htmlStr
      .replace(/^<pre class="/, '<span class="inline-code-highlight ')
      .replace(/<\/pre>$/, '</span>');
  };
};
```
