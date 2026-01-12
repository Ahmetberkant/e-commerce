import React from "react";

const teamMembers = [
  {
    id: 1,
    name: "Kristin Watson",
    role: "Founder",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&h=200&auto=format&fit=crop",
    desc: "the quick fox jumps over the lazy dog",
  },
  {
    id: 2,
    name: "Floyd Miles",
    role: "Founder",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&h=200&auto=format&fit=crop",
    desc: "the quick fox jumps over the lazy dog",
  },
  {
    id: 3,
    name: "Eleanor Pena",
    role: "Founder",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
    desc: "the quick fox jumps over the lazy dog",
  },
  {
    id: 4,
    name: "Jane Cooper",
    role: "Founder",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
    desc: "the quick fox jumps over the lazy dog",
  },
];

const MeetOurTeam = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-[1050px] mx-auto">
        <div className="text-center mb-16 flex flex-col items-center gap-4">
          <h2 className="text-[#252B42] text-4xl font-bold">Meet Our Team</h2>
          <p className="text-[#737373] text-sm max-w-[450px] leading-relaxed">
            Problems trying to resolve the conflict between the two major realms
            of Classical physics: Newtonian mechanics
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col items-center text-center p-6 transition-all hover:shadow-xl hover:-translate-y-2 duration-300 rounded-lg"
            >
              <div className="w-32 h-32 mb-6 overflow-hidden rounded-full border-4 border-[#FAFAFA] shadow-sm">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h6 className="text-[#23A6F0] font-bold text-sm mb-2">
                {member.role}
              </h6>

              <h5 className="text-[#252B42] font-bold text-base mb-3">
                {member.name}
              </h5>

              <p className="text-[#737373] text-sm font-bold max-w-[160px] leading-relaxed">
                {member.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetOurTeam;
