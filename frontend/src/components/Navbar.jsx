import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between py-3 px-4'>
            <div>
                <Link to={'/'}>
                    <h1 className='font-bold text-md'>Inventory <spam className="text-blue-400">Manager</spam></h1>
                </Link>
            </div>
            <div>
                <ul className='flex text-sm gap-x-5'>
                    <li className='hover:cursor-pointer text-white bg-blue-400 px-3 py-1 rounded hover:bg-blue-200 hover:text-blue-600'><Link to={'/login'}></Link>Login</li>
                    <li className='hover:cursor-pointer border border-blue-400 hover:bg-blue-400 hover:text-white rounded px-3 py-1'><Link to={'/register'}></Link>Register</li>
                    
                </ul>
            </div>
        </nav>
  )
}

export default Navbar