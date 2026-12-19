import { FaAward, FaClock, FaUser } from "react-icons/fa";

const featureItems = [
  {
    icon: <FaUser />,
    title: "User Friendly",
    desc: "Everyone can smoothly book their own study room in a few clicks.",
  },
  {
    icon: <FaAward />,
    title: "Verified by officials",
    desc: "Every room is monitored by officials so listings stay trustworthy.",
  },
  {
    icon: <FaClock />,
    title: "All-time access",
    desc: "Students can access this website and book a room at any time.",
  },
];

export default function Details() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-4 mb-14">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm">
            Our Benefits
          </h2>
          <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            Why Choose StudyNook?
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featureItems.map((f) => (
            <div
              key={f.title}
              className="group p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl text-center space-y-5"
            >
              <div className="mx-auto w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {f.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">{f.title}</h4>
              <p className="text-slate-500 dark:text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
