import {parseInlineLinks} from '../utils/parseInlineLinks'
import type {EntryListItem} from '../i18n'
import {EntryDatePills} from './EntryDatePills'

function EntryContent({item}: {item: Exclude<EntryListItem, string>}) {
    return (
        <div className="entry-list-item-content">
            {item.logo && <img src={item.logo} alt="" className="entry-list-logo"/>}
            <span>{parseInlineLinks(item.text)}</span>
            {item.period && <EntryDatePills period={item.period}/>}
        </div>
    )
}

export function EntryList({items, className = 'content-list'}: {items: EntryListItem[]; className?: string}) {
    return (
        <ul className={className}>
            {items.map((item, index) => typeof item === 'string' ? (
                <li key={index}>{parseInlineLinks(item)}</li>
            ) : 'items' in item ? (
                <li key={index}>
                    <EntryContent item={item}/>
                    <ul className="sub-items">
                        {item.items.map((sub, subIndex) => (
                            <li key={subIndex}>
                                {typeof sub === 'string' ? parseInlineLinks(sub) : <EntryContent item={sub}/>}
                            </li>
                        ))}
                    </ul>
                </li>
            ) : (
                <li key={index}><EntryContent item={item}/></li>
            ))}
        </ul>
    )
}
