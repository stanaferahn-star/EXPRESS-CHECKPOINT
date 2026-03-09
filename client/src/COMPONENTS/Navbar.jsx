import {Link} from "react-router-dom"

const Navbar = () => {
  return (
    <nav
        className="bg-cover bg-center bg-no-repeat border-b border-gray-800"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
        }}
      >
        {/* Dark overlay for better text contrast */}

        <div className="relative z-10 mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">
              {/* logo */}
              <Link
                className="flex flex-shrink-0 items-center mr-4"
                to="/"
              >
                <img
                  className="h-10 w-auto"
                  src="IMAGES/react.svg"
                  alt="The Nilote Electronics"
                />
                <span className="hidden md:block text-white text-2xl font-bold ml-2">
                  The Nilote Electronics
                </span>
              </Link>
              <div className="md:ml-auto">
                <div className="flex space-x-2">
                  <Link to="/" className="text-white hover:bg-blue-600 hover:text-white rounded-md px-3 py-2 transition duration-300 font-bold">
                    Home
                  </Link>
                  <Link to="/ourservices" className="text-white hover:bg-blue-600 hover:text-white rounded-md px-3 py-2 transition duration-300 font-bold">
                    our services
                  </Link>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
  )
}

export default Navbar
