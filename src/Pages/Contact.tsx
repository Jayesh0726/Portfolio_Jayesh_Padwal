import React from 'react'

function Contact() {
  return (
    <div className='w-screen h-screen overflow-hidden bg-gradient-to-b from-[#010101] via-slate-950 to-slate-950'>
    <div
                className="w-[34%] h-[55%] flex items-center z-40  ml-72 justify-center py-14 relative mt-32 border-transparent border-[1px] rounded-2xl bg-none"
              >
                <form className="w-full ml-1 h-full" action="">
                  <div className="flex items-center gap-5 w-[40rem]">
                    <input
                      type="text"
                      placeholder="Name"
                      className="border-[1px] w-1/2 border-b-slate-400 border-transparent text-white px-5 py-4 outline-none bg-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Surname"
                      className="border-[1px] w-1/2 border-b-slate-400 border-transparent text-white px-5 py-4 outline-none bg-transparent"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="mt-5 w-[40rem] border-[1px] border-b-slate-400 border-transparent text-white px-5 py-4 outline-none bg-transparent"
                  />
                  <textarea
                    className="mt-5 w-[40rem] h-[12rem] resize-none border-[1px] border-b-slate-400 border-transparent text-white px-5 py-4 outline-none bg-transparent"
                    placeholder="Write your message!"
                  ></textarea>
                  <div
                    className="mt-14 group w-[40rem] overflow-hidden font-mark-regular px-4 py-2 bg-blue-500 border-[1px] border-blue-500 relative flex items-center justify-center rounded-lg cursor-pointer"
                  >
                    <input
                      type="submit"
                      value="Submit"
                      className="z-50 relative cursor-pointer text-slate-50 font-mark-regular font-semibold text-lg uppercase"
                    />
                  </div>
                </form>
    </div>
    </div>
  )
}

export default Contact