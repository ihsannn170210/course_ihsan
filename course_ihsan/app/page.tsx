// Data Course
const courses = [
  {
    title: "UI/UX Design",
    category: "Beginner",
    price: "Rp40.000",
    icon: "🎨",
  },
  {
    title: "Frontend Web",
    category: "Popular",
    price: "Rp90.000",
    icon: "💻",
  },
  {
    title: "React JS",
    category: "Premium",
    price: "Rp150.000",
    icon: "⚛️",
  },
];

export default function Home() {
  return (
   <div className="text-black">
<main className="bg-gray-100 min-h-screen">


      <header className="sticky top-0 bg-white border-b">

        <div className="max-w-6xl mx-auto flex justify-between items-center p-5">

          {/* Logo */}
          <h1 className="text-2xl font-extrabold text-orange-500">
            LearnHub
          </h1>

          {/* Menu */}
          <nav className="flex gap-8 items-center">

            <a href="#" className="hover:text-orange-500">
              Home
            </a>

            <a href="#" className="hover:text-orange-500">
              Courses
            </a>

            <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-orange-500 transition">
              Login
            </button>

          </nav>

        </div>

      </header>

    

      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>

            <p className="text-orange-500 font-semibold">
              #BelajarDariRumah
            </p>

            <h2 className="text-5xl font-black mt-3 leading-tight">
              Upgrade Skill,
              <br />
              Raih Karier Impian.
            </h2>

            <p className="mt-5 text-gray-600">
              Belajar pemrograman dengan materi sederhana,
              mentor berpengalaman, dan proyek nyata.
            </p>

            <button className="mt-8 bg-orange-500 text-white px-8 py-3 rounded-full hover:bg-orange-600 transition">
              Jelajahi Kursus
            </button>

          </div>

          {/* Kanan */}
          <div className="flex justify-center">

          <div className="flex justify-center">
  <img
    src="/ihsan.jpeg"
    alt="Laptop"
    className="w-90 rounded-3xl shadow-lg"
  />
</div>

          </div>

        </div>

      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">

        <h2 className="text-4xl font-bold mb-10">
          Popular Courses
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {courses.map((course, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-md hover:-translate-y-2 hover:shadow-xl transition"
            >

              <div className="text-5xl">
                {course.icon}
              </div>

              <span className="inline-block mt-4 bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm">
                {course.category}
              </span>

              <h3 className="text-2xl font-bold mt-4">
                {course.title}
              </h3>

              <p className="text-gray-500 mt-3">
                Belajar dari dasar hingga siap membuat project sendiri.
              </p>

              <p className="text-orange-500 font-bold text-xl mt-5">
                {course.price}
              </p>

              <button className="w-full mt-6 bg-black text-white py-3 rounded-full hover:bg-orange-500 transition">
                Ikuti Sekarang
              </button>

            </div>

          ))}

        </div>

      </section>

    </main>
    </div>
  );
}
   
   