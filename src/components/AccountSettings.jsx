import { useLocation } from 'react-router-dom';
const AccountSettings = () => {

  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();
  const { state } = location;

  if (!state) {
    return (
      <>
        {user ? (
          <div>
            <h1 className='font-[Rubik] text-lg text-[#1D2226] pt-7 pb-5 pl-4'>Account Settings</h1>
            <div className='px-5 py-10 bg-[#F7F8F9] h-[50.75rem] w-[23.4375rem]'>

              <div className='flex justify-start items-start gap-5 mb-7.5'>

                <div className="relative inline-block">
                  <img className="inline" src="Ellipse.png" alt="Ellipse" />
                  <img
                    className="absolute bottom-2 right-1 translate-x-1/4 translate-y-1/4"
                    src="Group.png"
                    alt="Group"
                  />
                </div>

                <div className='font-[Rubik]'>
                  <h1 className='font-semibold'>{user.name}</h1>
                  <p>{user.email}</p>
                </div>
              </div>

              <p className='font-[Rubik]'>
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
                Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna
                Aliquyam Erat, Sed Diam
              </p>

              <hr className="border-t-2 border-dashed border-[#CBCBCB] -mx-5 mt-5" />
              <hr className="border-t-2 border-dashed border-[#CBCBCB] -mx-5 mt-[31.875rem]" />
            </div>
          </div>
        ) : (
          <h1 className='text-4xl'>please create an account to view the user profile!</h1>
        )}
      </>
    )
  }

  return (
    <>
      {user ? ((state.email === user.email && state.password === user.password) ? (
        <>
          <div>
            <h1 className='font-[Rubik] text-lg text-[#1D2226] pt-7 pb-5 pl-4'>Account Settings</h1>
            <div className='px-5 py-10 bg-[#F7F8F9] h-[50.75rem] w-[23.4375rem]'>

              <div className='flex justify-start items-start gap-5 mb-7.5'>

                <div className="relative inline-block">
                  <img className="inline" src="Ellipse.png" alt="Ellipse" />
                  <img
                    className="absolute bottom-2 right-1 translate-x-1/4 translate-y-1/4"
                    src="Group.png"
                    alt="Group"
                  />
                </div>

                <div className='font-[Rubik]'>
                  <h1 className='font-semibold'>{user.name}</h1>
                  <p>{user.email}</p>
                </div>
              </div>

              <p className='font-[Rubik]'>
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
                Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna
                Aliquyam Erat, Sed Diam
              </p>
              <hr className="border-t-2 border-dashed border-[#CBCBCB] -mx-5 mt-5" />
              <hr className="border-t-2 border-dashed border-[#CBCBCB] -mx-5 mt-[31.875rem]" />
            </div>
          </div>
        </>
      ) : (
        <h1 className='text-red-500 text-4xl'>Invalid credentials!</h1>
      )) : (
        <h1 className='text-4xl'>please login to view the user profile!</h1>
      )}
    </>
  )
}

export default AccountSettings
