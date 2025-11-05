import {
  Avatar,
  Backdrop,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CircularProgress,
  Divider,
  Grid,
  LinearProgress,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { blue } from "@mui/material/colors";
import moment from "moment";
import { useSnackbar } from "notistack";
import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getPollById,
  giveLikeToPoll,
  postCommentOnPoll,
  postVotedOnPoll,
} from "../../services/poll/poll";
import CommentIcon from "@mui/icons-material/Comment";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

function ViewPollDetails() {
  const [poll, setPoll] = useState();
  const [likesCount, setLikesCount] = useState();
  const [commentsCount, setCommentsCount] = useState();
  const [comments, setComments] = useState();
  const [newComment, setNewComment] = useState();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const { id } = useParams();

  const handleVoted = async (pollId: number, optionsId: number) => {
    setLoading(true);
    try {
      const obj = {
        optionsId: optionsId,
        pollId: pollId,
      };
      const response = await postVotedOnPoll(obj);
      if (response.status === 200) {
        enqueueSnackbar("Voted successfully", {
          variant: "success",
          autoHideDuration: 5000,
        });
        fetchData();
      }
    } catch (error) {
      if (error.response && error.response.status === 406) {
        enqueueSnackbar("Poll has expired and cannot be voted on", {
          variant: "error",
          autoHideDuration: 5000,
        });
      }
      fetchData();
    } finally {
      setLoading(false);
    }
  };

  const fetchData = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const response = await getPollById(Number(id));
      if (response.status === 200) {
        setPoll(response.data.pollDTO);
        setLikesCount(response.data.likesCount);
        setCommentsCount(response.data.commentsCount);
        setComments(response.data.commentDTOS);
        console.log("My Polls:", response.data);
      }
    } catch (error) {
      enqueueSnackbar("Failed to fetch polls", {
        variant: "error",
        autoHideDuration: 5000,
      });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar, id]);

  const handleClick = async (pollId: number) => {
    setLoading(true);
    try {
      const response = await giveLikeToPoll(pollId);
      if (response.status === 200) {
        fetchData();
      }
    } catch (error) {
      enqueueSnackbar("error while giving like", {
        variant: "error",
        autoHideDuration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (pollId: number) => {
    setLoading(true);
    try {
      const obj = {
        pollId: pollId,
        content: newComment,
      };
      const response = await postCommentOnPoll(obj);
      if (response.status === 201) {
        enqueueSnackbar("Comment added successfully", {
          variant: "success",
          autoHideDuration: 5000,
        });
        fetchData();
      }
    } catch (error) {
      enqueueSnackbar("error while adding comment", {
        variant: "error",
        autoHideDuration: 5000,
      });
    } finally {
      setNewComment("");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={3} direction="column" alignItems="center">
          {poll === undefined && !loading ? (
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Typography variant="h4" sx={{ fontSize: "3rem" }}>
                hi
              </Typography>

              <Typography variant="h6" color="text.secondary" gutterBottom>
                Oops,Poll not Found
              </Typography>
            </Box>
          ) : (
            poll && (
              <Grid
                key={poll.id}
                xs={12}
                sm={8}
                sx={{ width: 450, maxWidth: "100%" }}
              >
                <Card sx={{ width: 450, maxWidth: "100%", mt: 3 }}>
                  <CardHeader
                    avatar={
                      <Avatar sx={{ bgcolor: blue[500] }} aria-label="recipe">
                        {poll.username.charAt(0) || "?"}
                      </Avatar>
                    }
                    title={poll.username}
                    subheader={moment(poll.postedDate).fromNow()}
                  />
                  <CardContent sx={{ mb: 0, pt: 0 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ cursor: "pointer" }}
                    >
                      <strong>{poll.question}</strong>
                    </Typography>
                    {poll.voted || poll.expired
                      ? poll.optionsDTOS.map((option) => (
                          <React.Fragment key={option.id}>
                            <div
                              style={{ position: "relative", width: "100%" }}
                            >
                              <LinearProgress
                                variant="determinate"
                                value={
                                  isNaN(
                                    (option.voteCount / poll.totalVoteCount) *
                                      100
                                  )
                                    ? 0
                                    : (option.voteCount / poll.totalVoteCount) *
                                      100
                                }
                                sx={{ height: 30, bgcolor: "#CCD7DF", mt: 1 }}
                              />
                              <div
                                style={{
                                  position: "absolute",
                                  top: "50%",
                                  left: 0,
                                  width: "100%",
                                  transform: "translateY(-50%)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "flex-start",
                                }}
                              >
                                <Typography variant="body2">
                                  {option.title} -{" "}
                                  {isNaN(
                                    (option.voteCount / poll.totalVoteCount) *
                                      100
                                  )
                                    ? "0%"
                                    : `${
                                        (option.voteCount /
                                          poll.totalVoteCount) *
                                        100
                                      }%`}
                                </Typography>
                                {option.userVotedThisOption && (
                                  <CheckCircleOutlineIcon
                                    sx={{ marginLeft: "4px", fontSize: "20px" }}
                                  />
                                )}
                              </div>
                            </div>
                          </React.Fragment>
                        ))
                      : poll.optionsDTOS.map((option) => (
                          <Paper
                            elevation={3}
                            sx={{ p: 1, width: "95%", mt: 1 }}
                            key={option.id}
                            onClick={() => handleVoted(poll.id, option.id)}
                          >
                            {option.title}
                          </Paper>
                        ))}
                  </CardContent>

                  <CardActions
                    disableSpacing
                    sx={{
                      pt: 0,
                      justifyContent: "center",
                      textAlign: "center",
                    }}
                  >
                    {poll.expired ? (
                      <Typography variant="body2" color="text.secondary">
                        <strong>{poll.totalVoteCount}</strong> votes Final
                        results
                      </Typography>
                    ) : (
                      <>
                        <Typography variant="body2" color="text.secondary">
                          Vote: <strong>{poll.totalVoteCount}</strong>
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ ml: 2 }}
                        >
                          Expires At:{" "}
                          <strong>
                            {moment(poll.expiredAt).format(
                              "HH:mm on MMMM D,YYYY"
                            )}
                          </strong>
                        </Typography>
                      </>
                    )}
                  </CardActions>

                  <Divider />
                  <Box sx={{ width: "100%", p: 1, cursor: "pointer" }}>
                    <Grid
                      container
                      rowSpacing={1}
                      columnSpacing={{ xs: 1, sm: 2, md: 3 }}
                    >
                      <Grid
                        xs={6}
                        rowSpacing={1}
                        sx={{ justifyContent: "center", textAlign: "center" }}
                      >
                        <Grid
                          item
                          xs={6}
                          sx={{ justifyContent: "center", textAlign: "center" }}
                        >
                          <Grid
                            container
                            direction="row"
                            alignItems="center"
                            justifyContent="center"
                          >
                            {poll.liked ? (
                              <FavoriteIcon sx={{ color: "red" }} />
                            ) : (
                              <FavoriteBorderIcon
                                onClick={() => handleClick(poll.id)}
                              />
                            )}
                            <Typography sx={{ ml: 1 }}>{likesCount}</Typography>
                          </Grid>
                        </Grid>
                      </Grid>
                      <Grid
                        xs={6}
                        sx={{ justifyContent: "center", textAlign: "center" }}
                      >
                        <Grid
                          container
                          direction="row"
                          alignItems="center"
                          justifyContent="center"
                        >
                          <CommentIcon sx={{ color: blue[500] }} />
                          <Typography sx={{ ml: 1 }}>
                            {commentsCount}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Box>
                </Card>
                <Box mt={3}>
                  <Card sx={{ maxWidth: 450 }}>
                    <CardContent>
                      <Typography
                        variant="h6"
                        gutterBottom
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                        }}
                      >
                        Comments
                      </Typography>
                      <Box sx={{ maxHeight: "200px", overflowY: "auto", p: 1 }}>
                        {comments.map((comment, index) => (
                          <>
                            <Divider />
                            <Typography
                              key={index}
                              variant="body1"
                              gutterBottom
                              sx={{ mb: -2, pt: 2 }}
                            >
                              <strong>{comment.content}</strong>
                            </Typography>
                            <p>
                              Posted {moment(comment.createdAt).fromNow()} by{" "}
                              {comment.username}
                            </p>
                            <Divider />
                          </>
                        ))}
                      </Box>
                      <Box mt={2}>
                        <TextField
                          fullWidth
                          variant="outlined"
                          label="Add a comment"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                        />
                      </Box>
                      <Box mt={2} textAlign="right">
                        <Button
                          variant="contained"
                          color="primary"
                          disabled={!newComment || newComment.trim() === ""}
                          onClick={() => handleSubmit(poll.id)}
                        >
                          Post Comment
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              </Grid>
            )
          )}
        </Grid>
      </Box>
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loading}
      >
        <CircularProgress color="success" />
      </Backdrop>
    </>
  );
}

export default ViewPollDetails;
