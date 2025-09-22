export const IHASHER_MANAGER = 'IHasherManager';

export default interface IHasherManager
{
    hash(plain: string): Promise<string>;
    
    compare(plain: string, hash: string): Promise<boolean>;
}
