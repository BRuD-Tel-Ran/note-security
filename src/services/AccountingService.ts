export default interface AccountingService {
    signIn(username: string, password: string):string;
    signUp(usernME: string, password: string, role: string): void
}