import React from 'react';

const Banner = ({ inProgressCount }) => {

    const resolvedCount = 0;

    return (

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-15 max-w-7xl mx-auto">


            <div className="card relative overflow-hidden h-48 bg-gradient-to-br from-[#2D0066] via-[#7433FF] to-[#BD93F9] text-white shadow-xl">
                <figure className="absolute inset-0 z-0 opacity-40">
                    <img
                        className="w-full h-full object-cover"
                        src="https://i.ibb.co.com/8LmFgKh4/vector1.png"
                        alt="Background Pattern" />
                </figure>
                <div className="card-body items-center justify-center relative z-10">
                    <h2 className="text-2xl font-bold opacity-90">In-Progress</h2>
                    <p className="text-6xl font-black mt-2">{inProgressCount}</p>
                </div>
            </div>


            <div className="card relative overflow-hidden h-48 bg-gradient-to-br from-[#6EE7B7] via-[#108542] to-[#064E3B] text-white shadow-xl">
                <figure className="absolute inset-0 z-0 opacity-30">
                    <img
                        className="w-full h-full object-cover"
                        src="https://i.ibb.co.com/1YNpv4My/vector2.png"
                        alt="Background Pattern" />
                </figure>
                <div className="card-body items-center justify-center relative z-10">
                    <h2 className="text-2xl font-bold opacity-90">Resolved</h2>
                    <p className="text-6xl font-black mt-2">{resolvedCount}</p>
                </div>
            </div>

        </div>
    );
};

export default Banner;