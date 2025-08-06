import { useRef, useState, useEffect } from "react"
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import 'react-toastify/dist/ReactToastify.css';
const Manager = () => {
    const ref = useRef();
    const passwordRef = useRef();
    const [form, setform] = useState({
        site: "",
        username: "",
        password: ""
    });
    const [passwordArray, setpasswordArray] = useState([]);
    const getpasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json();
        setpasswordArray(passwords)
    }
    useEffect(() => {
        getpasswords()
    }, [])

    const savePassword = async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            // setpasswordArray([...passwordArray, {...form,id: uuidv4()}])
            if (form.id) {
                await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })
            }
            await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
            await getpasswords();
            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form,id: uuidv4()}]))
            // console.log([...passwordArray,  {...form,id: uuidv4()}])
            setform({
                site: "",
                username: "",
                password: ""
            })
            toast('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
        else {
            toast('Error: Password not saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }
    const deletePassword = async (id) => {
        setpasswordArray(passwordArray.filter(item => item.id !== id))
        let res = await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id }) })
        // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id!==id)))
        toast('Deleted successfully!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }
    const editPassword = (id) => {
        setform({ ...passwordArray.filter(item => item.id === id)[0], id: id })
        setpasswordArray(passwordArray.filter(item => item.id !== id))
    }
    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("icons/eyecross.png")) {
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "password"
        }
        else {
            passwordRef.current.type = "text"
            ref.current.src = "icons/eyecross.png"
        }
    }
    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)
    }
    return (
        <>
            <ToastContainer />

            <div className="absolute inset-0 -z-10 h-full w-full bg-purple-100 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
                <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div>
            </div>
            <div className='px-4 py-8 md:px-8 lg:px-40 lg:py-16 mx-auto min-h-[81.6vh] max-w-7xl'>
                <h1 className='text-2xl sm:text-3xl lg:text-4xl py-2 text-center'>
                    <span className="text-green-500">&lt;</span>
                    pass
                    <span className="text-green-500">Lock/&gt;</span>
                </h1>
                <p className='py-2 text-green-800 text-base sm:text-lg text-center'>Your passwords are secured with us</p>

                <div className="text-green flex flex-col p-4 text-black gap-4 items-center">
                    <input
                        value={form.site}
                        onChange={handlechange}
                        type="text"
                        name="site"
                        className='rounded-full border border-purple-700 w-full p-2 px-4 text-black text-sm sm:text-base'
                        placeholder='Enter website url'
                        id="site"
                        required
                    />

                    <div className="flex flex-col sm:flex-row gap-4 w-full">
                        <input
                            value={form.username}
                            onChange={handlechange}
                            type="text"
                            name="username"
                            className='rounded-full border border-purple-700 w-full p-2 px-4 text-black text-sm sm:text-base'
                            placeholder='Enter Username'
                            id="username"
                            required
                        />
                        <div className="relative w-full">
                            <input
                                ref={passwordRef}
                                value={form.password}
                                onChange={handlechange}
                                type="password"
                                name="password"
                                className='rounded-full border border-purple-700 w-full p-2 px-4 pr-10 text-black text-sm sm:text-base'
                                placeholder='Enter Password'
                                id="password"
                                required
                            />
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer" onClick={showPassword}>
                                <img ref={ref} width={16} src="icons/eye.png" alt="toggle password visibility" />
                            </span>
                        </div>
                    </div>

                    <button
                        onClick={savePassword}
                        className="border-2 border-purple-600 flex justify-center items-center bg-purple-400 rounded-full p-2 sm:p-3 w-fit px-4 sm:px-6 hover:bg-purple-300 cursor-pointer text-sm sm:text-base transition-colors"
                    >
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>
                        Save
                    </button>
                </div>

                <div className="passwords px-4">
                    <h2 className='font-bold text-lg sm:text-xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div className="text-center py-8 text-gray-600">No passwords to show</div>}

                    {passwordArray.length !== 0 && (
                        <div className="overflow-x-auto mb-10">
                            <table className="table-auto w-full min-w-[600px] rounded-md overflow-hidden">
                                <thead className="bg-purple-700 text-white">
                                    <tr>
                                        <th className='py-3 px-2 text-white text-sm sm:text-base'>Site</th>
                                        <th className='py-3 px-2 text-white text-sm sm:text-base'>Username</th>
                                        <th className='py-3 px-2 text-white text-sm sm:text-base'>Password</th>
                                        <th className='py-3 px-2 text-white text-sm sm:text-base'>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-purple-200">
                                    {passwordArray.map((item, index) => {
                                        return <tr key={index}>
                                            <td className='py-3 px-2 border border-white text-center'>
                                                <div className='flex items-center justify-center gap-1 flex-wrap'>
                                                    <a
                                                        href={item.site}
                                                        target='_blank'
                                                        className="text-xs sm:text-sm lg:text-base break-all hover:text-purple-700 transition-colors"
                                                        rel="noopener noreferrer"
                                                    >
                                                        {item.site}
                                                    </a>
                                                    <div className='lordiconcopy cursor-pointer flex-shrink-0' onClick={() => { copyText(item.site) }}>
                                                        <lord-icon
                                                            style={{ "width": "20px", "height": "20px" }}
                                                            src="https://cdn.lordicon.com/xuoapdes.json"
                                                            trigger="hover">
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-3 px-2 border border-white text-center'>
                                                <div className='flex items-center justify-center gap-1'>
                                                    <span className="text-xs sm:text-sm lg:text-base break-all">{item.username}</span>
                                                    <div className='lordiconcopy cursor-pointer flex-shrink-0' onClick={() => { copyText(item.username) }}>
                                                        <lord-icon
                                                            style={{ "width": "20px", "height": "20px" }}
                                                            src="https://cdn.lordicon.com/xuoapdes.json"
                                                            trigger="hover">
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-3 px-2 border border-white text-center'>
                                                <div className='flex items-center justify-center gap-1'>
                                                    <span className="text-xs sm:text-sm lg:text-base">{"*".repeat(item.password.length)}</span>
                                                    <div className='lordiconcopy cursor-pointer flex-shrink-0' onClick={() => { copyText(item.password) }}>
                                                        <lord-icon
                                                            style={{ "width": "20px", "height": "20px" }}
                                                            src="https://cdn.lordicon.com/xuoapdes.json"
                                                            trigger="hover">
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-3 px-2 border border-white text-center'>
                                                <div className="flex items-center justify-center gap-2">
                                                    <span className='cursor-pointer' onClick={() => { editPassword(item.id) }}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/qawxkplz.json"
                                                            trigger="hover"
                                                            style={{ "width": "20px", "height": "20px" }}>
                                                        </lord-icon>
                                                    </span>
                                                    <span className='cursor-pointer' onClick={() => { deletePassword(item.id) }}>
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/xyfswyxf.json"
                                                            trigger="hover"
                                                            style={{ "width": "20px", "height": "20px" }}>
                                                        </lord-icon>
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Manager
