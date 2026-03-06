import React from 'react';

const Navbar = () => {
    return (

        <div className="sticky top-0 z-50 shadow-sm navbar bg-base-100 px-4 md:px-8">

            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="products.html">FAQ</a></li>
                        <li><a href="about.html">Changelog</a></li>
                        <li><a href="contact.html">Contact</a></li>
                        <button className="bg-gradient-to-br from-[#2D0066] via-[#7433FF] to-[#BD93F9] text-white btn btn-sm rounded-2xl mt-2">
                            <span className="text-lg">+</span> New Ticket
                        </button>
                    </ul>
                </div>

                <a className="text-xl font-bold cursor-pointer">CS — Ticket System</a>
            </div>

            <div className="navbar-end gap-2">

                <ul className="hidden lg:flex px-1 menu menu-horizontal font-medium text-gray-600">
                    <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Download</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                </ul>


                <button className="btn rounded-2xl hidden lg:flex bg-gradient-to-br from-[#2D0066] via-[#7433FF] to-[#BD93F9] text-white border-none normal-case">
                    <span className="text-lg">
                        <img className='mt-1 w-5 h-5 mr-1' src="https://i.ibb.co.com/SwFSWKw3/ic-outline-plus.png" alt="plus icon" />
                    </span>
                    New Ticket
                </button>
            </div>
        </div>
    );
};

export default Navbar;