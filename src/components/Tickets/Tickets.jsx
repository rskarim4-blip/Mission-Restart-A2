import React, { use } from 'react';
import Ticket from '../Ticket/Ticket';

const Tickets = ({ ticketPromise, setINProgressCount, inProgressCount, selectedCard, setIsSelectedCard }) => {
    const ticketData = use(ticketPromise);

    return (
        <div className='max-w-7xl mx-auto p-4 md:p-8'>
            <div className='flex flex-col lg:flex-row gap-8 items-start'>


                <div className="flex-1 w-full">
                    <div className="mb-8">
                        <h1 className='text-3xl font-bold text-slate-800'>Customer Tickets</h1>
                    </div>


                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {
                            ticketData.map(ticket => <Ticket setIsSelectedCard={setIsSelectedCard} selectedCard={selectedCard} inProgressCount={inProgressCount} setINProgressCount={setINProgressCount} ticket={ticket}></Ticket>)
                        }
                    </div>
                </div>



                <aside className="w-full lg:w-80 space-y-6 lg:sticky lg:top-8 self-start">







                    <div className="">

                        <h1 className='text-3xl font-bold text-slate-800'>{ }</h1>

                        <div className="space-y-3 mt-4">





                        </div>

                    </div>



                    {/* কুইক অ্যাকশন কার্ড */}

                    <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">

                        <h3 className="font-bold text-slate-800 mb-2">Incorrect Billing Address"</h3>
                        <p>Customer's billing address shows a different city. They updated it but it still displays the old one</p>

                        <div className="flex flex-col gap-2">

                            <button className="btn bg-gradient-to-br from-[#6EE7B7] via-[#108542] to-[#064E3B] btn-block text-white border-none shadow-md">Complete</button>

                            <button className="btn bg-gradient-to-br from-[#2D0066] via-[#7433FF] to-[#BD93F9]text-slate-500 hover:bg-slate-50 text-white">Resolved Task</button>

                        </div>

                    </div>

                </aside>

                {

                }

            </div>
        </div>
    );
};

export default Tickets;