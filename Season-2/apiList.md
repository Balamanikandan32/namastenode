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
post - /request/review/accepted/:acceptedProfileId
post - /request/review/rejected/:rejectedProfileId

## User Router

get - /user/connections
get - /user/connectionsRequest
get - /user/feed
