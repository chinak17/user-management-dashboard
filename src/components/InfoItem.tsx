interface InfoItemProps {
    label: string
    value: string | number
}

function InfoItem({ label, value }: InfoItemProps) {

    return (

        <div className="min-w-0">

            <p className="text-sm text-gray-500 mb-1">
                {label}
            </p>

            <p className="font-medium text-gray-800 break-words">
                {value}
            </p>

        </div>

    )
}

export default InfoItem