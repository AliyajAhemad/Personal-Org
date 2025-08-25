public class Plotter {
    class Point{
        Double x;
        Double y;
        Point(Double x,Double y){
            this.x=x;
            this.y=y;
        }
        Double getXcordinate(){
            return x;
        }
        Double getYcordinate(){
            return y;
        }
    }
    list<Point> points=new list<Point>();
    public void plot(Double x,Double y){
        points.add(new Point(x,y));
        system.debug(''+points);
    }
}