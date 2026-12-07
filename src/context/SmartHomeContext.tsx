import { useContext, createContext, useState, type ReactNode, } from "react";

export type TempUnit = 'C' | 'F';

interface SmartHomeContextValue {
    tempUnit: TempUnit;
    toggleTempUnit: () => void;
    alertBannerEnabled: boolean;
    toggleAlertBanner: () => void;

}

const SmartHomeContext = createContext<SmartHomeContextValue | null>(null);

interface SmartHomeProvideProps {
    children: ReactNode;
}

export function SmartHomeProvide({ children }:
    SmartHomeProvideProps) {

    const [tempUnit, setTempUnit] = useState<TempUnit>('C');
    const [alertBannerEnabled, setAlertBannerEnabled] = useState<boolean>(false);

    const toggleTempUnit = () => {
        setTempUnit((prev) => (prev === 'C' ? 'F' : 'C'));
    }
    const toggleAlertBanner = () => {
        setAlertBannerEnabled((prev) => !prev);
    }
    const value: SmartHomeContextValue = {
        tempUnit, toggleTempUnit, alertBannerEnabled, toggleAlertBanner,
    };
    return (
        <SmartHomeContext.Provider value={value}>
            {children}
        </SmartHomeContext.Provider>
    )
}

export function useSmartHome(): SmartHomeContextValue {
    const context = useContext(SmartHomeContext);
    if (!context) {
        throw new Error(
            'useSmartHome должен быть внутри SmartHomeProvider'
        );

    }
    return context;
}