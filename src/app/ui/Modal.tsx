import { SiteButton } from '../../features/site_button/ui/SiteButton';
import './Modal.css';
import type IModal from '../../features/modal/model/IModal';
import { useContext } from 'react';
import AppContext from '../../features/context/lib/AppContext';

export default function Modal({modal, setModal}: {
        modal:IModal,
        setModal:React.Dispatch<React.SetStateAction<IModal|undefined>>;
    } ) {
        const {theme} = useContext(AppContext);
    const closeClick = () => {
        setModal(undefined);
    };

    const bgClick = () => {
        if(modal.isCancellable) {
            closeClick();
        }
    }

    return <div style={{backgroundColor: theme?.colorScheme.surfaceDim}} className="app-modal" onClick={bgClick}>
        <div className="app-modal-content" onClick={e => e.stopPropagation()}>
            <span onClick={closeClick} className="material-symbols-outlined app-modal-close">close</span>
            {modal.title && (
                <h2 className='app-modal-title'>{modal.title}</h2>
            )}
            <p className='app-modal-message'>{modal.message}</p>
            {modal.buttons && ( 
                <div className='app-modal-buttons'>
                    {modal.buttons.map((btn, i) => "title" in btn 
                    ? (<SiteButton 
                            key={btn.title} 
                            title={btn.title} 
                            buttonType={btn.type}
                            action={() => {
                                if(btn.action) { btn.action(); }
                            closeClick();}} />)  
                    : (<span key={i} className='app-modal-custom-btn' onClick={closeClick}>{btn}</span>)
                )}
                
            </div>
            )}
        </div>
    </div>

}

/*
Система модальних діалогів
Модальний - такий, що блокує взаємодію з застосунком до закриття діалогу.
*/


