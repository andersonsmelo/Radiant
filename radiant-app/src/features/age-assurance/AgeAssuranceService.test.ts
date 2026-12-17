import { createAgeAssuranceService } from './AgeAssuranceService';

describe('AgeAssuranceService', () => {
    it('sem módulo nativo (Android, Jest), responde que não é exigido', async () => {
        await expect(createAgeAssuranceService(() => null).requestOnce()).resolves.toEqual({ status: 'notRequired' });
    });

    it('pergunta ao sistema uma vez só por abertura do app', async () => {
        const requestAgeRange = jest.fn().mockResolvedValue({ status: 'shared', lowerBound: 18, upperBound: null });
        const service = createAgeAssuranceService(() => ({ requestAgeRange }));
        await service.requestOnce();
        await expect(service.requestOnce()).resolves.toEqual({ status: 'shared', lowerBound: 18, upperBound: null });
        expect(requestAgeRange).toHaveBeenCalledTimes(1);
    });

    it('falha do módulo nativo não impede o app de abrir', async () => {
        const service = createAgeAssuranceService(() => ({ requestAgeRange: () => Promise.reject(new Error('boom')) }));
        await expect(service.requestOnce()).resolves.toEqual({ status: 'unavailable', reason: 'Error: boom' });
    });
});
