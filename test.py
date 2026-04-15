# CTF Quiz Game
print("Welcome to the CTF Quiz Game!")
score = 0

# Question 1
answer = input("What does CTF stand for? ")
if answer.lower() == "capture the flag":
    print("Correct! +10 points")
    score += 10
else:
    print("Sorry, it's 'Capture the Flag'")

print(f"Your final score: {score}")