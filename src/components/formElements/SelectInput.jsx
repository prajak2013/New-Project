const SelectInput = ({ label, options = [], value, onChange }) => {
    return (
        <div className="mr-4 flex flex-col gap-2 w-full">
            {label && (
                <label className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}

            <select
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                className="w-full 
                width-strech  
                rounded-md 
                border border-gray-300  
                px-3 py-2"
            //  
            //   text-sm text-gray-700
            //   bg-white
            //   
            //  
            //   shadow-sm
            //   focus:outline-none
            //   focus:ring-2
            //   focus:ring-blue-500
            //   focus:border-blue-500
            //   hover:border-gray-400
            //   transition
            //   cursor-pointer

            >
                {/* <option value="">Select option</option> */}

                {options.length > 0 && options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
export default SelectInput;
