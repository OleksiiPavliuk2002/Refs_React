import React, { useRef, useEffect, useState } from 'react';

import './input.css';

export default function Input() {
    const operatorInputRef = useRef(null);
    const phoneInputRef = useRef(null);
    const [operatorName, setOperatorName] = useState('');
    const [operatorValue, setOperatorValue] = useState('');
    const [phoneValue, setPhoneValue] = useState('');

    const mobileOperators = {
        '67': 'Kyivstar', '68': 'Kyivstar', '96': 'Kyivstar', '97': 'Kyivstar', '98': 'Kyivstar',
        '50': 'Vodafone', '66': 'Vodafone', '95': 'Vodafone', '99': 'Vodafone',
        '63': 'Lifecell', '73': 'Lifecell', '93': 'Lifecell',
        '91': '3mob',
        '92': 'People.net',
        '89': 'intertelecom', '94': 'intertelecom'
    };

    useEffect(() => {
        operatorInputRef.current.focus();
    }, []);

    const handleOperatorInput = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        setOperatorValue(value);
        
        if (value.length === 2) {
            const operator = mobileOperators[value] || 'Unknown';
            setOperatorName(operator);
            phoneInputRef.current.focus();
        } else {
            setOperatorName('');
        }
    };

    const handlePhoneInput = (e) => {
        const value = e.target.value.replace(/\D/g, ''); 
        setPhoneValue(value);
    };

    const isComplete = operatorValue.length === 2 && phoneValue.length === 7;

    return (
        <div>
            <span data-testid="operator-name">{operatorName}</span>
            <span>+38 0</span>
            <input 
                ref={operatorInputRef}
                type="text" 
                data-testid="operator-input"
                value={operatorValue}
                onInput={handleOperatorInput}
                maxLength={2}
            />
            <span data-testid="check-icon">{isComplete ? '✔️' : ' - '}</span>
            <input 
                ref={phoneInputRef}
                type="text" 
                data-testid="phone-input"
                value={phoneValue}
                onInput={handlePhoneInput}
                maxLength={7}
            />
        </div>
    );
}
