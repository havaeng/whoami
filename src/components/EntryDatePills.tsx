export function EntryDatePills({period}: {period: string | string[]}) {
    const periods = typeof period === 'string' ? [period] : period

    return (
        <span className={periods.length > 1 ? 'entry-date-pills is-stacked' : 'entry-date-pills'}>
            {periods.map((date) => (
                <span className="entry-date-pill" key={date}>{date}</span>
            ))}
        </span>
    )
}
