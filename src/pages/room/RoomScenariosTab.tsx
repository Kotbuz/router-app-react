import { useState } from 'react';
import { useParams } from 'react-router-dom';

interface Scenario {
    id: number;
    title: string;
    description: string;
    enabled: boolean;
}

const INITIAL_SCENARIOS: Scenario[] = [
    {
        id: 1,
        title: 'Климат-контроль',
        description: 'Автоматическое поддержание комфортной температуры и влажности в помещении',
        enabled: true,
    },
    {
        id: 2,
        title: 'Ночной режим освещения',
        description: 'Приглушение основного света и включение ночной подсветки после 22:00',
        enabled: false,
    },
];

export function RoomScenariosTab() {
    const { roomId } = useParams<{ roomId: string }>();

    const [scenarios, setScenarios] = useState<Scenario[]>(INITIAL_SCENARIOS);

    const toggleScenario = (id: number) => {
        setScenarios((prevScenarios) =>
            prevScenarios.map((scenario) =>
                scenario.id === id
                    ? { ...scenario, enabled: !scenario.enabled }
                    : scenario
            )
        );
    };

    return (
        <div>
            <h2>Сценарии для помещения №{roomId}</h2>
            <div>
                {scenarios.map((scenario) => (
                    <div key={scenario.id} >
                        <h3>{scenario.title}</h3>
                        <p>{scenario.description}</p>
                        <p>
                            Статус: {scenario.enabled ? 'Включен' : 'Выключен'}
                        </p>
                        <button onClick={() => toggleScenario(scenario.id)}>
                            {scenario.enabled ? 'Выключить' : 'Включить'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
