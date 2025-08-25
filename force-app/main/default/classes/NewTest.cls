public class NewTest {
    static Integer n1 = 0;
    public NewTest(Integer num){
        n1 = n1 + num;
        system.debug('New Class Created');
    }
    public void numOfInstances(){
        system.debug(NewTest.n1);
    }
}