import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="Capture.PNG" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Artificial Intelligence (AI) is a rapidly evolving field that enables machines to perform tasks that typically require human intelligence, such as learning, problem-solving, and decision-making. Unlike traditional software, AI systems can improve over time by analyzing data, recognizing patterns, and adapting to new information. It plays a transformative role in areas like healthcare, finance, education, and entertainment — powering innovations from personalized learning tools to autonomous vehicles. More than just automation, AI represents a shift toward machines that can think, create, and even collaborate with humans. As AI continues to grow, it is reshaping how we live, work, and interact with technology.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Usman yousaf
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Ai developer Lalian
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page