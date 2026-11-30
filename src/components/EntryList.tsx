import {parseInlineLinks} from '../utils/parseInlineLinks'
import type {EntryListItem} from '../i18n'
import {EntryDatePills} from './EntryDatePills'

export function EntryList({items, className = 'content-list'}: {items: EntryListItem[]; className?: string}) {
    return (
        <ul className={className}>
            {items.map((item, index) => typeof item === 'string' ? (
                <li key={index}>{parseInlineLinks(item)}</li>
            ) : (
                <li key={index}>
                    {parseInlineLinks(item.text)}
                    <ul className="sub-items">
                        {item.items.map((sub, subIndex) => (
                            <li key={subIndex}>
                                {typeof sub === 'string' ? parseInlineLinks(sub) : (
                                    <div className="entry-list-dated-item">
                                        <span>{parseInlineLinks(sub.text)}</span>
                                        <EntryDatePills period={sub.period}/>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </li>
            ))}
        </ul>
    )
}
