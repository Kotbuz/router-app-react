import { useParams } from "react-router-dom";
import { useReducer, useEffect } from "react";
import { initialElementState, roomElementReducer, type RoomelementData } from "../../state/roomElementReducer";
import { useSmartHome, type TempUnit } from "../../context/SmartHomeContext";

function formTemperature(cel: number, unit: TempUnit):
    string {
    if (unit === 'F') {
        const far = (cel * 9) / 5 + 32;
        return `${far.toFixed(1)} F`;
    }
    return `${cel} C`
}


type RoomParams = {
    roomId: string;
}

function fetchRoomElement(roomId: string): Promise<RoomelementData> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (roomId === '999') {
                reject(new Error(`Помещение ${roomId} не отвечает`));
                return;
            }
            resolve({
                roomId,
                roomName: `Объект ${roomId}`,
                temperature: 18 + (Number(roomId)),
                humidity: 42,
            })
        }, 1000)
    })
}


export function RoomSensorTab() {
    const { tempUnit } = useSmartHome();
    const { roomId } = useParams<RoomParams>();
    const [state, dispatch] = useReducer(roomElementReducer, initialElementState);
    useEffect(() => {
        if (!roomId) {
            dispatch({ type: 'FETCH_ERROR', error: 'Нет ID' });
            return;
        }
        let cancelled = false;
        dispatch({ type: 'FETCH_START' });
        fetchRoomElement(roomId).then((element) => {
            if (!cancelled) {
                dispatch({ type: 'FETCH_SUCCESS', payload: element });
            }
        }).catch((err: unknown) => {
            if (!cancelled) {
                const message = err instanceof Error ? err.message : 'Ошибка загрузки';
                dispatch({ type: 'FETCH_ERROR', error: message })
            }
        });
        return () => {
            cancelled = true;

        };
    }, [roomId]);
    if (state.status !== 'success') {
        return <p>{state.status === 'loading' ? 'загрузка показаний датчиков...' : `Ошибка: ${state.error}`}</p>
    }

    return (
        <div>
            <h2>Датчики помещения №Х{roomId}</h2>
            <ul>
                <li>Температура: {formTemperature(state.data.temperature, tempUnit)}</li>
                <li>Влдажность: {state.data.humidity}%</li>
                <li>Датчик откртия двери: закрыто</li>
            </ul>
        </div>
    )
}