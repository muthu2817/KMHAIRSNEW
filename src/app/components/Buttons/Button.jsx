
const Btn = ({ text }) => {
    return (
        <button className="inline-flex text-white bg-gradient-to-r from-[#C5A14E] via-[#D2A637] to-[#C5A14E] text-[18px]  md:px-6 md:py-3 ip:py-2 ip:px-4 hover:text-stone-700 rounded-xl relative">
            {text}
        </button>
    );
}

export default Btn;