import Link from 'next/link';

const experiences = [
  {
    role: "df",
    company: "dfgdsgf Hungary Kft.",
    period: "2019 - Jelenleg",
    description: "ASDasdadhasdasdsadhasd"
  },
  {
    role: "fsh",
    company: "hdgfdh Zrt.",
    period: "2015 - 2019",
    description: "ASDasdadhasdasdsadhasd"
  },
  {
    role: "Tanácsadó",
    company: "afdafdasdf Kft.",
    period: "2013 - 2015",
    description: "ASDasdadhasdasdsadhasd"
  }
];

export default function Tapasztalat() {
  return (
    <section className="bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#005f6b] uppercase tracking-wider mb-4">
              Szakmai Tapasztalat
            </h2>
            <div className="w-24 h-1 bg-[#00d1ff] mx-auto rounded-full"></div>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-[#121212] p-6 md:p-8 rounded-xl border border-gray-800 hover:border-[#005f6b]/50 transition-colors duration-300 shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-blue-500 mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-white font-semibold text-lg mb-2">
                      {exp.company}
                    </p>
                  </div>

                  <div className="text-gray-500 text-sm md:text-base font-medium whitespace-nowrap">
                    {exp.period}
                  </div>
                </div>

                <p className="text-gray-400 mt-4 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}