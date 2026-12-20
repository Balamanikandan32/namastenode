# API LIST

## AUTH ROUTER

post - /signup
post - /login
get - /logout
post - /forgot-password

## PROFILE ROUTER

get - /profile
patch - /profile/edit

## CONNECTIONREQUEST ROUTER

status - interested, ignored, accepted, rejected

post - /request/send/interested/:interestProfileId
post - /request/send/ignored/:ignoredProfileId

<!-- As logic remains same for this above two api we can make this as dynamic -->

post - /request/send/:status/:toUserId

post - /request/review/accepted/:requestedId
post - /request/review/rejected/:requestedId

<!-- As logic remains same for this above two api we can make this as dynamic -->

post - /request/review/:status/:requestedId

## User Router

get - /user/connections/received
get - /user/connections
get - /user/feed
