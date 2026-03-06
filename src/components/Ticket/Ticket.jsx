import React, { useState } from 'react';

const Ticket = ({ ticket, setINProgressCount, inProgressCount, selectedCard, setIsSelectedCard }) => {
    const [isSelected, setIsSelected] = useState(false);

    const handleSelect = () => {
        const inProgressCount = Number(ticket.ticket) || 1;

        if (!isSelected) {

            setIsSelected(true);
            setINProgressCount((prev) => (Number(prev) || 0) + inProgressCount);
            console.log(`Ticket #${ticket.id} selected. Count increased.`);
        }
        setIsSelectedCard([...selectedCard, ticket])
    };

    return (
        <div
            onClick={handleSelect}
            key={ticket.id}
            className={`cursor-pointer bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between 
                ${isSelected ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200'}`}
        >
            <div>
                <div className="flex justify-between items-start mb-4 gap-2">
                    <h3 className="text-xl font-bold text-slate-800 leading-tight">
                        {ticket.title}
                    </h3>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold bg-amber-400 text-amber-900 shadow-sm whitespace-nowrap">
                        <span className="w-2 h-2 rounded-full bg-amber-900 opacity-70"></span>
                        {ticket.status}
                    </span>
                </div>

                <p className="text-slate-600 text-[15px] leading-relaxed mb-6">
                    {ticket.description}
                </p>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-dashed border-slate-200 mt-auto">
                <div className="flex items-center gap-4 sm:gap-6">
                    <span className="text-slate-400 font-medium text-sm">#{ticket.id}</span>
                    <span className="text-sm font-bold text-rose-500 whitespace-nowrap">
                        {ticket.priority} Priority
                    </span>
                </div>

                <div className="flex items-center gap-4 sm:gap-8 text-sm">
                    <span className="text-slate-700 font-semibold truncate max-w-[80px] sm:max-w-none">{ticket.customer}</span>
                    <span className="text-slate-500 font-medium whitespace-nowrap">
                        {ticket.date || ticket.createdAt}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Ticket;