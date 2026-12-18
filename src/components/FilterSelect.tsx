interface FilterSelectProps {
    label: string;
    value: string;
    options: string[];
    placeholder: string;
    onChange: (value: string) => void;
}

function FilterSelect({
    label,
    value,
    options,
    placeholder,
    onChange
}: FilterSelectProps) {

    return (
        <label className="block">

            <span className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </span>

            <select
                value={value}
                onChange={(event) =>
                    onChange(event.target.value)
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >

                <option value="">
                    {placeholder}
                </option>

                {options.map((option) => (

                    <option
                        key={option}
                        value={option}
                    >
                        {option}
                    </option>

                ))}

            </select>

        </label>
    )
}

export default FilterSelect