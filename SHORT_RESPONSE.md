# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content).

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

Asynchronous code is code that takes time to execute. This means that if we call an asynchronous function and we return data from that function that we want to use, we have to make the rest of our code wait on that function to finish.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

When you send a GET request, you're asking for the data from the source URL you're inputting, similar to searching a question up on Google. You're asking for the data on that webpage. When you send a POST request, you're trying to send data over to the source URL. That's like filling out an RSVP form, where you're sending your attendance status to the source URL.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

Vite allows us to create a development server, in order to send the files that we have on our local computer using the https:// protocol. If we don't use the https:// protocol, we would encounter a CORS error, because we can't load resources from other computers outside our own with the file:// protocol. Vite is one way to deploy webpages on `https://`, but there are other ways to deploy a development server.
