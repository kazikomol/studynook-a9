import React from "react";
import { FaUserGraduate, FaLightbulb } from "react-icons/fa";

const comments = [
  {
    quote:
      "StudyNook helped me book a room for my team's project study sessions. It was quick and easy.",
    author: "Asif Rahman",
    role: "CSE Undergraduate Student",
    icon: <FaUserGraduate className="w-5 h-5" />,
  },
  {
    quote:
      "I earn from my unused study space by listing it on StudyNook. It is unbelievable how simple it is.",
    author: "Nahid",
    role: "Study Room Owner",
    icon: <FaLightbulb className="w-5 h-5" />,
  },
];

export default function Comment() {
  return (
    <section className="container mx-auto px-4 pb-16">
      <h2 className="text-4xl text-center font-bold text-slate-900 dark:text-white mb-8">
        What students say
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {comments.map((comment) => (
          <figure
            key={comment.author}
            className="p-8 md:p-10 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <blockquote className="text-lg md:text-xl font-medium text-slate-800 dark:text-slate-200 mb-8 leading-relaxed">
              “{comment.quote}”
            </blockquote>
            <figcaption className="flex items-center gap-4 border-t border-slate-200 dark:border-slate-800 pt-6">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                {comment.icon}
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{comment.author}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {comment.role}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
