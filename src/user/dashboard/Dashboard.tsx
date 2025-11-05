import { useCallback, useEffect, useState } from "react";
import { getAllPolls, postVotedOnPoll } from "../../services/poll/poll";
import { useSnackbar } from "notistack";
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
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Popover,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router";
import { blue } from "@mui/material/colors";
import moment from "moment";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import DeleleOutlineIcon from "@mui/icons-material/DeleteOutline";

function Dashboard() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const open = Boolean(anchorEl);

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getAllPolls();
      if (response.status === 200) {
        setPolls(response.data);
        console.log("All Polls:", response.data);
      }
    } catch (error) {
      enqueueSnackbar("Failed to fetch polls", {
        variant: "error",
        autoHideDuration: 5000,
      });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  const handlePopoverOpen = (
    event: { currentTarget: SetStateAction<null> },
    poll: any
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedPoll(poll);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={3} direction="column" alignItems="center">
          {polls.length === 0 && !loading ? (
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
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No Polls Found
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate("/poll")}
              >
                Create a Poll
              </Button>
            </Box>
          ) : (
            polls.map((poll) => (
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
                        {poll.username.charAt(0)}
                      </Avatar>
                    }
                    action={
                      <>
                        <IconButton
                          aria-label="settings"
                          onClick={(e) => handlePopoverOpen(e, poll)}
                        >
                          <MoreVertIcon />
                        </IconButton>
                        <Popover
                          sx={{ width: "10%" }}
                          open={open && selectedPoll === poll}
                          anchorEl={anchorEl}
                          onClose={handlePopoverClose}
                          anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right",
                          }}
                        >
                          <Box>
                            <MenuItem
                              onClick={() => navigate(`/poll/${poll.id}/view`)}
                            >
                              <RemoveRedEyeIcon />
                            </MenuItem>
                            <MenuItem
                              sx={{ color: "red" }}
                              onClick={() => handleDeletePoll(poll.id)}
                            >
                              <DeleleOutlineIcon />
                            </MenuItem>
                          </Box>
                        </Popover>
                      </>
                    }
                    title={poll.username}
                    subheader={moment(poll.postedDate).fromNow()}
                  />
                  <CardContent sx={{ mb: 0, pt: 0 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ cursor: "pointer" }}
                      onClick={() => navigate(`/poll/${poll.id}`)}
                    >
                      <strong>{poll.question}</strong>
                    </Typography>
                    {poll.optionsDTOS.map((option) => (
                      <Paper
                        elevation={3}
                        sx={{ p: 1, width: "95%", mt: 1 }}
                        key={option.id}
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
                  </CardActions>
                </Card>
              </Grid>
            ))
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

export default Dashboard;
