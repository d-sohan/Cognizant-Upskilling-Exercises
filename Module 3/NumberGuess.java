import java.util.*;

public class NumberGuess {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int target = (int)(Math.random()*100)+1;
        int guess;
        do {
            guess = sc.nextInt();

            if(guess > target)
                System.out.println("Too High");
            else if(guess < target)
                System.out.println("Too Low");

        } while(guess != target);
        System.out.println("Correct");
    }
}